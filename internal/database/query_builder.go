package database

import (
	"log"
	"strings"
)

type queryBuilder struct {
	sql   strings.Builder
	where bool
	args  []any
}

const (
	sqlCapacity  = 1 << 9 // 1024
	argsCapacity = 1 << 6 // 64
)

func QueryBuilder(base string) *queryBuilder {
	builder := &queryBuilder{
		args: make([]any, 0, argsCapacity),
	}
	builder.sql.Grow(sqlCapacity)
	builder.sql.WriteString(base)
	return builder
}

func (q *queryBuilder) andWhere() {
	if q.where {
		q.sql.WriteString("\nAND ")
	} else {
		q.sql.WriteString("\nWHERE ")
		q.where = true
	}
}
func (q *queryBuilder) Where(column string, operator string, value string) {
	q.andWhere()
	q.sql.WriteString(column)
	q.sql.WriteString(" ")
	q.sql.WriteString(operator)
	q.sql.WriteString(" ?")
	q.args = append(q.args, value)
}

func (q *queryBuilder) WhereMatch(column string, value string) {
	q.andWhere()
	q.sql.WriteString("MATCH(")
	q.sql.WriteString(column)
	q.sql.WriteString(") AGAINST(? IN BOOLEAN MODE)")
	q.args = append(q.args, value)
}

func (q *queryBuilder) WhereNull(column string) {
	q.andWhere()
	q.sql.WriteString(column)
	q.sql.WriteString(" IS NULL")
}
func (q *queryBuilder) WhereNotNull(column string) {
	q.andWhere()
	q.sql.WriteString(column)
	q.sql.WriteString(" IS NOT NULL")
}
func (q *queryBuilder) Limit(limit uint8) {
	q.sql.WriteString("\nLIMIT ?")
	q.args = append(q.args, limit)
}
func (q *queryBuilder) Offset(offset uint64) {
	q.sql.WriteString("\nOFFSET ?")
	q.args = append(q.args, offset)
}

func (q *queryBuilder) ToSQL() (string, []any) {
	str := q.sql.String()
	if len(str) > sqlCapacity {
		log.Print(q.sql, "\nlen(str) > sqlCapacity ", len(str))
	}
	if len(q.args) > argsCapacity {
		log.Print(q.sql, "\nq.args > argsCapacity ", len(q.args))
	}
	return str, q.args
}
