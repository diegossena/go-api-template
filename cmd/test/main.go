package main

import (
	"context"
	"diegossena/go-api-template/internal/config"
	"diegossena/go-api-template/internal/database"
	"diegossena/go-api-template/internal/store"
	"log"

	"github.com/joho/godotenv"
)

func main() {
	godotenv.Load()
	ctx := context.Background()

	db, err := database.CreateConnection(config.DSNWithoutDB())
	if err != nil {
		log.Fatal("database CreateConnection ", err)
	}
	defer db.Close()

	str := store.New(db)
}
