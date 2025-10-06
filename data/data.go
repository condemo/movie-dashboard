package data

import (
	"movie-dashboard/types"
)

type MediaData struct {
	MediaList []types.MediaResume
	fetcher   *dataFetcher
}

func NewMediaData() *MediaData {
	md := []types.MediaResume{{
		Id:    1,
		Title: "Test",
	}}
	return &MediaData{
		MediaList: md,
		fetcher:   &dataFetcher{},
	}
}
