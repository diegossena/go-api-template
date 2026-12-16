package store

import (
	"diegossena/go-api-template/internal/dbtx"
	"diegossena/go-api-template/internal/store/users"
)

type Store struct {
	Users *users.Store
}

func New(db dbtx.DBTX) *Store {
	return &Store{
		Users: users.New(db),
	}
}
