package users

import (
	"context"
	"diegossena/go-api-template/internal/snowflake"
)

type UserCreateParams struct {
	Name string
}

func (s *Store) Create(ctx context.Context, params UserCreateParams) (*User, error) {
	uid := snowflake.GetUniqueID()
	_, err := s.db.ExecContext(ctx,
		"INSERT INTO `users` (`uid`, `name`) VALUES (?, ?)",
		uid, params.Name,
	)
	if err != nil {
		return nil, err
	}
	user := &User{UID: uid, Name: params.Name}
	return user, nil
}
