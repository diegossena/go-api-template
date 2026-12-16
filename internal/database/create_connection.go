package database

import (
	"context"
	"database/sql"
	"time"

	_ "github.com/go-sql-driver/mysql"
)

func CreateConnection(url string) (*sql.DB, error) {
	const QueryTimeoutDuration = 5 * time.Second
	db, err := sql.Open("mysql", url)
	if err != nil {
		return nil, err
	}
	// db.SetMaxIdleConns(1)
	// db.SetMaxOpenConns(1)
	// db.SetConnMaxIdleTime(QueryTimeoutDuration)
	ctx, cancel := context.WithTimeout(context.Background(), QueryTimeoutDuration)
	defer cancel()
	if err = db.PingContext(ctx); err != nil {
		return nil, err
	}
	return db, nil
}
