package main

import (
	"context"
	"fmt"

	"movie-dashboard/data"
	"movie-dashboard/types"
)

// App struct
type App struct {
	mediaData *data.MediaData
	ctx       context.Context
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{
		mediaData: data.NewMediaData(),
	}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}

// Greet returns a greeting for the given name
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}

func (a *App) GetData() []types.MediaResume {
	return a.mediaData.MediaList
}

// TODO: Mejorar error handling
func (a *App) UpdateData(offset, limit int) []types.MediaResume {
	data, err := a.mediaData.Fetch(offset, limit)
	if err != nil {
		fmt.Println("error => ", err)
		return nil
	}
	a.mediaData.MediaList = data

	return a.mediaData.MediaList
}
