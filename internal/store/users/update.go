package users

import (
	"context"
	"strings"
)

type UserUpdateParams struct {
	UID  uint64
	Name *string
}

func (s *Store) Update(ctx context.Context, params UserUpdateParams) error {
	sets := []string{}
	args := []any{}
	if params.Name != nil {
		sets = append(sets, "name = ?")
		args = append(args, *params.Name)
	} else if len(sets) == 0 {
		return nil
	}
	args = append(args, params.UID)
	res, err := s.db.ExecContext(ctx,
		`UPDATE users SET `+strings.Join(sets, ", ")+` WHERE uid = ?`,
		args...,
	)
	if err != nil {
		return err
	} else if n, _ := res.RowsAffected(); n == 0 {
		return ErrNotFound
	}
	return nil
}
