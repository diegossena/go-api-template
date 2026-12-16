package users

import (
	"context"
	"diegossena/go-api-template/internal/database"
)

type UserListParams struct {
	Q      string
	Limit  uint8
	Offset uint64
}

func (s *Store) List(ctx context.Context, params UserListParams) ([]*User, error) {
	queryBuilder := database.QueryBuilder(
		"SELECT `uid`, `name` FROM `users`",
	)
	queryBuilder.Limit(params.Limit)
	queryBuilder.Offset(params.Offset)
	if params.Q != "" {
		queryBuilder.WhereMatch("`name`", params.Q)
	}
	sql, bindings := queryBuilder.ToSQL()
	rows, err := s.db.QueryContext(ctx, sql, bindings...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	response := make([]*User, 0, params.Limit)
	for rows.Next() {
		var data User
		err := rows.Scan(&data.UID, &data.Name)
		if err != nil {
			return nil, err
		}
		response = append(response, &data)
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}
	return response, nil
}
