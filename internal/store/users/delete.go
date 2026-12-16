package users

import "context"

func (s *Store) Delete(ctx context.Context, uid uint64) error {
	res, err := s.db.ExecContext(
		ctx,
		"DELETE FROM `users` WHERE `uid` = ?",
		uid,
	)
	if err != nil {
		return err
	}
	if n, _ := res.RowsAffected(); n == 0 {
		return ErrNotFound
	}
	return nil
}
