package main

import (
	"context"
	"fmt"
	"log"

	"movie-dashboard/config"
	"movie-dashboard/data"
	"movie-dashboard/types"
)

// App struct
type App struct {
	mediaData  *data.MediaData
	ctx        context.Context
	mediaLimit int
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{
		mediaData:  data.NewMediaData(),
		mediaLimit: 32,
	}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
	_ = a.UpdateData(0)
}

// Greet returns a greeting for the given name
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}

func (a *App) GetData() []types.MediaResume {
	return a.mediaData.MediaList
}

// TODO: Mejorar error handling
func (a *App) UpdateData(offset int) []types.MediaResume {
	data, err := a.mediaData.Fetch(offset, a.mediaLimit)
	if err != nil {
		fmt.Println("error => ", err)
		return nil
	}
	a.mediaData.MediaList = data

	return a.mediaData.MediaList
}

func (a *App) GetItemsPerPage() int {
	return a.mediaLimit
}

func (a *App) GetSelectedData() *types.Media {
	return a.mediaData.SelectedMedia
}

func (a *App) UpdateSelectedMedia(id int64) *types.Media {
	m, err := a.mediaData.GetMedia(id)
	if err != nil {
		fmt.Println("error => ", err)
	}
	a.mediaData.SelectedMedia = &m
	return a.GetSelectedData()
}

func (a *App) GetTotalMediaCount() int64 {
	var count int64
	count, err := a.mediaData.GetTotalCount()
	if err != nil {
		fmt.Println("error -> ", err)
		return 0
	}

	return count
}

func (a *App) GetMediaFiltered(f types.Filter, offset int) []types.MediaResume {
	mr, err := a.mediaData.GetMediaFiltered(f, offset)
	if err != nil {
		fmt.Println("error -> ", err)
	}
	a.mediaData.MediaList = mr

	return a.mediaData.MediaList
}

func (a *App) GetUpdateDate() string {
	date, err := a.mediaData.GetUpdateDate()
	if err != nil {
		fmt.Println("'GetUpdateDate' error => ", err)
		return "something went wrong"
	}
	fmt.Println("lastupdatedate=>", date)
	return date
}

func (a *App) GetCurrentConfig() config.Config {
	return *config.MainConfig
}

func (a *App) UpdateConfig(c config.Config) {
	config.MainConfig = &c
	if err := config.MainConfig.Save(); err != nil {
		log.Fatal(err)
	}
}
