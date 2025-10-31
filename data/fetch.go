package data

import (
	"bytes"
	"encoding/json"
	"fmt"
	"log"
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

	defer func() {
		err = res.Body.Close()
		if err != nil {
			log.Fatal(err)
		}
	}()

	ml := make([]types.MediaResume, limit)
	err = json.NewDecoder(res.Body).Decode(&ml)
	if err != nil {
		return nil, err
	}

	return ml, nil
}

func (df *dataFetcher) GetMedia(id int64) (types.Media, error) {
	var m types.Media
	url := fmt.Sprintf("%s/movie/%d", os.Getenv("BACK_URL"), id)
	req, err := http.NewRequest("GET", url, nil)
	if err != nil {
		return m, err
	}

	res, err := df.client.Do(req)
	if err != nil {
		return m, err
	}

	defer func() {
		err = res.Body.Close()
		if err != nil {
			log.Fatal(err)
		}
	}()

	err = json.NewDecoder(res.Body).Decode(&m)
	if err != nil {
		return m, err
	}

	return m, nil
}

func (df *dataFetcher) GetTotalCount() (int64, error) {
	type count struct {
		Count int64 `json:"count"`
	}
	var t count
	req, err := http.NewRequest("GET", os.Getenv("BACK_URL")+"/movie/count", nil)
	if err != nil {
		return 0, err
	}

	res, err := df.client.Do(req)
	if err != nil {
		return 0, err
	}

	defer func() {
		err = res.Body.Close()
		if err != nil {
			log.Fatal(err)
		}
	}()

	err = json.NewDecoder(res.Body).Decode(&t)
	if err != nil {
		log.Fatal(err)
	}

	return t.Count, nil
}

func (df *dataFetcher) GetMediaFiltered(f types.Filter, offset int) ([]types.MediaResume, error) {
	req, err := http.NewRequest("GET", os.Getenv("BACK_URL")+"/movie", nil)
	if err != nil {
		return nil, err
	}

	off := strconv.FormatInt(int64(offset), 10)

	q := req.URL.Query()
	q.Add("offset", off)

	if f.Fav {
		q.Add("filter", "fav")
	} else if f.Viewed {
		q.Add("filter", "viewed")
	} else if f.Recomended {
		q.Add("filter", "recomended")
	}
	req.URL.RawQuery = q.Encode()

	res, err := df.client.Do(req)
	if err != nil {
		return nil, err
	}

	defer func() {
		err = res.Body.Close()
		if err != nil {
			log.Fatal(err)
		}
	}()

	ml := make([]types.MediaResume, 50)
	err = json.NewDecoder(res.Body).Decode(&ml)
	if err != nil {
		return nil, err
	}

	return ml, nil
}

func (df *dataFetcher) GetUpdateDate() (int64, error) {
	req, err := http.NewRequest("GET", os.Getenv("BACK_URL")+"/movie/last-update-date", nil)
	if err != nil {
		return 0, err
	}

	res, err := df.client.Do(req)
	if err != nil {
		return 0, err
	}

	defer func() {
		err = res.Body.Close()
		if err != nil {
			log.Fatal(err)
		}
	}()

	d := struct {
		Date int64 `json:"lastUpdate"`
	}{}
	err = json.NewDecoder(res.Body).Decode(&d)
	if err != nil {
		return 0, err
	}

	return d.Date, nil
}

// TODO:
func (df *dataFetcher) UpdateMediaBooleans(m types.MediaBooleans) (types.Media, error) {
	var media types.Media
	body, err := json.Marshal(&m)
	if err != nil {
		return media, err
	}
	req, err := http.NewRequest("PUT", os.Getenv("BACK_URL")+"/movie/resume", bytes.NewBuffer(body))
	if err != nil {
		return media, err
	}

	res, err := df.client.Do(req)
	if err != nil {
		return media, nil
	}
	defer func() {
		err = res.Body.Close()
		if err != nil {
			log.Fatal(err)
		}
	}()

	err = json.NewDecoder(res.Body).Decode(&media)

	return media, nil
}
