package migrations

import (
	"encoding/json/v2"

	"ganigeorgiev.com/pocketbase/pocketbase/core"
	m "ganigeorgiev.com/pocketbase/pocketbase/migrations"
)

func init() {
	m.Register(func(app core.App) error {
		collection, err := app.FindCollectionByNameOrId("pbc_32095254")
		if err != nil {
			return err
		}

		// update collection data
		if err := json.Unmarshal([]byte(`{
			"listRule": "@request.auth.id=user || @request.auth.isTreasurer=true",
			"viewRule": "@request.auth.id=user || @request.auth.isTreasurer=true"
		}`), &collection); err != nil {
			return err
		}

		return app.Save(collection)
	}, func(app core.App) error {
		collection, err := app.FindCollectionByNameOrId("pbc_32095254")
		if err != nil {
			return err
		}

		// update collection data
		if err := json.Unmarshal([]byte(`{
			"listRule": "@request.auth.id=user.id||@request.auth.isTreasurer=true",
			"viewRule": "@request.auth.id=user.id||@request.auth.isTreasurer=true"
		}`), &collection); err != nil {
			return err
		}

		return app.Save(collection)
	})
}
