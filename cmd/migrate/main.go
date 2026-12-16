package main

import (
	"context"
	"database/sql"
	"diegossena/go-api-template/internal/config"
	"diegossena/go-api-template/internal/database"
	"embed"
	"fmt"
	"io/fs"
	"log"
	"os"
	"sort"

	"github.com/joho/godotenv"
)

//go:embed *.sql
var migrationFiles embed.FS

func dropDatabase(ctx context.Context, db *sql.Conn, dbName string) error {
	query := fmt.Sprintf("DROP DATABASE IF EXISTS `%s`", dbName)
	_, err := db.ExecContext(ctx, query)
	return err
}
func createDatabase(ctx context.Context, db *sql.Conn, dbName string) error {
	query := fmt.Sprintf(
		"CREATE DATABASE `%s` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci",
		dbName,
	)
	_, err := db.ExecContext(ctx, query)
	return err
}
func useDatabase(ctx context.Context, db *sql.Conn, dbName string) error {
	query := fmt.Sprintf("USE `%s`", dbName)
	_, err := db.ExecContext(ctx, query)
	return err
}

func main() {
	godotenv.Load()

	ctx := context.Background()

	dbName := os.Getenv("DB_DATABASE")
	if dbName == "" {
		log.Fatal("DB_DATABASE is required")
	}

	db, err := database.CreateConnection(config.DSNWithoutDB())
	if err != nil {
		log.Fatal("database CreateConnection ", err)
	}
	defer db.Close()
	conn, err := db.Conn(ctx)
	if err != nil {
		log.Fatal("admin Conn: ", err)
	}
	defer conn.Close()
	log.Printf("DROP DATABASE `%s`\n", dbName)
	if err := dropDatabase(ctx, conn, dbName); err != nil {
		log.Fatal("dropDatabase ", err)
	}
	log.Printf("CREATE DATABASE `%s`\n", dbName)
	if err := createDatabase(ctx, conn, dbName); err != nil {
		log.Fatal("createDatabase ", err)
	} else if err := useDatabase(ctx, conn, dbName); err != nil {
		log.Fatal("useDatabase ", err)
	}
	entries, err := fs.ReadDir(migrationFiles, ".")
	if err != nil {
		log.Fatal("read embedded dir: %w", err)
	}
	files := make([]string, 0, len(entries))
	for _, entry := range entries {
		if entry.IsDir() {
			continue
		}
		files = append(files, entry.Name())
	}
	sort.Strings(files)
	for _, file := range files {
		log.Printf("%s\n", file)
		content, err := fs.ReadFile(migrationFiles, file)
		if err != nil {
			log.Fatalf("read embedded file %s: %w", file, err)
		}
		if _, err := conn.ExecContext(ctx, string(content)); err != nil {
			log.Fatalf("exec %s: %w", file, err)
		}
	}
}
