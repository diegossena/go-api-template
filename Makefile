start:
	clear
	go run ./cmd/api
	
migrate:
	go run ./cmd/migrate

test:
	go run ./cmd/test
	
build:
	go build -o bin/api.exe ./cmd/api