package users

import (
	"diegossena/go-api-template/internal/dbtx"
	"errors"
)

type Store struct {
	db dbtx.DBTX
}

type User struct {
	UID  uint64
	Name string
}

var ErrNotFound = errors.New("users: usuário não encontrado")

func New(db dbtx.DBTX) *Store {
	return &Store{db}
}
