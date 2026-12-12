package main

import (
	"log"

	_ "dispuutbagger.nl/bass/migrations"
	"ganigeorgiev.com/pocketbase/pocketbase"
	"ganigeorgiev.com/pocketbase/pocketbase/apis"
	"ganigeorgiev.com/pocketbase/pocketbase/core"
	"ganigeorgiev.com/pocketbase/pocketbase/plugins/migratecmd"
	"ganigeorgiev.com/pocketbase/pocketbase/tools/osutils"
)

func main() {
	app := pocketbase.New()

	app.Cron().MustAdd("balance_updater", "*/15 * * * *", func() {
		if err := updateBalance(app); err != nil {
			app.Logger().Error("balance_updater job failed", "error", err)
		}
	})

	app.OnServe().BindFunc(func(e *core.ServeEvent) error {
		e.Router.POST("/actions/updateBalance", func(e *core.RequestEvent) error {
			return updateBalance(app)
		}).Bind(apis.RequireAuth("users"))

		return e.Next()
	})

	migratecmd.MustRegister(app, app.RootCmd, migratecmd.Config{
		// enable auto creation of migration files when making collection changes in the Dashboard
		// (the IsProbablyGoRun check is to enable it only during development)
		Automigrate: osutils.IsProbablyGoRun(),
	})

	if err := app.Start(); err != nil {
		log.Fatal(err)
	}
}
