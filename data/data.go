package data

import (
	"movie-dashboard/types"
)

type MediaData struct {
	*dataFetcher
	MediaList []types.MediaResume
}

func NewMediaData() *MediaData {
	// FIX: borrar
	md := []types.MediaResume{{
		Id:    1,
		Title: "Test",
	}}

	return &MediaData{
		newDataFetcher(),
		md,
	}
}
