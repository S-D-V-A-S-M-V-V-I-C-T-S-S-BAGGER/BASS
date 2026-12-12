package main

import (
	"fmt"

	"ganigeorgiev.com/pocketbase/pocketbase"
)

func updateBalance(app *pocketbase.PocketBase) error {
	_, err := app.DB().NewQuery(`INSERT INTO balances(user, balance) SELECT u.id, COALESCE(SUM(t.amountChange),0)
FROM users u
    LEFT JOIN "transactions" t ON u.id = t.user
GROUP BY u.id ON CONFLICT DO UPDATE SET balance=excluded.balance;`).Execute()
	if err != nil {
		return fmt.Errorf("update balances: %w", err)
	}

	return nil
}
