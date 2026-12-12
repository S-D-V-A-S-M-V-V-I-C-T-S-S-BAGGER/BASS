package migrations

import (
	"encoding/json/v2"

	"ganigeorgiev.com/pocketbase/pocketbase/core"
	m "ganigeorgiev.com/pocketbase/pocketbase/migrations"
)

func init() {
	m.Register(func(app core.App) error {
		collection, err := app.FindCollectionByNameOrId("pbc_481431688")
		if err != nil {
			return err
		}

		// update collection data
		if err := json.Unmarshal([]byte(`{
			"viewQuery": "SELECT u.id, COALESCE(SUM(t.amountChange),0) as balance\nFROM users u\nLEFT JOIN \"transactions\" t ON u.id = t.user\nGROUP BY u.id;"
		}`), &collection); err != nil {
			return err
		}

		return app.Save(collection)
	}, func(app core.App) error {
		collection, err := app.FindCollectionByNameOrId("pbc_481431688")
		if err != nil {
			return err
		}

		// update collection data
		if err := json.Unmarshal([]byte(`{
			"viewQuery": "SELECT u.id, sum(t.amountChange) as balance FROM users u, \"transactions\" t where u.id=t.user;"
		}`), &collection); err != nil {
			return err
		}

		return app.Save(collection)
	})
}
