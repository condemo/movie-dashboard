package data

import (
	"encoding/json"
	"net/http"
	"os"
	"strconv"

	"movie-dashboard/types"
)

type dataFetcher struct {
	client *http.Client
}

func newDataFetcher() *dataFetcher {
	return &dataFetcher{
		client: &http.Client{},
	}
}

// TODO:
func (df *dataFetcher) Fetch(offset, limit int) ([]types.MediaResume, error) {
	req, err := http.NewRequest("GET", os.Getenv("BACK_URL")+"/movie", nil)
	if err != nil {
		return nil, err
	}

	l := strconv.FormatInt(int64(limit), 10)
	off := strconv.FormatInt(int64(offset), 10)

	q := req.URL.Query()
	q.Add("limit", l)
	q.Add("offset", off)
	req.URL.RawQuery = q.Encode()

	res, err := df.client.Do(req)
	if err != nil {
		return nil, err
	}
	defer res.Body.Close()

	ml := make([]types.MediaResume, limit)
	err = json.NewDecoder(res.Body).Decode(&ml)
	if err != nil {
		return nil, err
	}

	return ml, nil
}
