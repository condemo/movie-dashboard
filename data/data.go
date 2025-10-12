package data

import (
	"movie-dashboard/types"
)

type MediaData struct {
	*dataFetcher
	MediaList     []types.MediaResume
	SelectedMedia *types.Media
}

func NewMediaData() *MediaData {
	return &MediaData{
		newDataFetcher(),
		[]types.MediaResume{},
		nil,
	}
}
