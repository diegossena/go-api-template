package config

import (
	"fmt"
	"os"
)

func buildDSN(host string, dbName string) string {
	return fmt.Sprintf(
		"%s:%s@tcp(%s:3306)/%s?parseTime=true",
		os.Getenv("DB_USER"), os.Getenv("DB_PASS"),
		host, dbName,
	)
}

func DSN() string {
	return buildDSN(os.Getenv("DB_HOST"), os.Getenv("DB_DATABASE"))
}
func ReadOnlyDSN() string {
	return buildDSN(os.Getenv("DB_READ_HOST"), os.Getenv("DB_DATABASE"))
}
func DSNWithoutDB() string {
	return buildDSN(os.Getenv("DB_READ_HOST"), "")
}
