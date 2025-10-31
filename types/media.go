package types

type Media struct {
	Id          int64  `json:"id,omitempty"`
	Type        string `json:"type,omitempty"`
	Title       string `json:"title,omitempty"`
	Year        int32  `json:"year,omitempty"`
	FirstAir    int32  `json:"firstAir,omitempty"`
	Genres      string `json:"genres,omitempty"`
	Seasons     int32  `json:"seasons,omitempty"`
	Caps        int32  `json:"caps,omitempty"`
	Description string `json:"description,omitempty"`
	Rating      int32  `json:"rating,omitempty"`
	Runtime     int32  `json:"runtime,omitempty"`
	Image       string `json:"image,omitempty"`
	Fav         bool   `json:"fav,omitempty"`
	Viewed      bool   `json:"viewed,omitempty"`
	Recomended  bool   `json:"recomended,omitempty"`
	Thumbnail   string `json:"thumbnail,omitempty"`
}

type MediaResume struct {
	Id          int64  `json:"id,omitempty"`
	Type        string `json:"type,omitempty"`
	Title       string `json:"title,omitempty"`
	Genres      string `json:"genres,omitempty"`
	Description string `json:"description,omitempty"`
	Thumbnail   string `json:"thumbnail,omitempty"`
	Fav         bool   `json:"fav,omitempty"`
	Viewed      bool   `json:"viewed,omitempty"`
	Recomended  bool   `json:"recomended,omitempty"`
	Rating      int32  `json:"rating,omitempty"`
}

type Filter struct {
	Fav        bool
	Viewed     bool
	Recomended bool
}

type MediaBooleans struct {
	Id         int64 `json:"id"`
	Fav        bool  `json:"fav"`
	Viewed     bool  `json:"viewed"`
	Recomended bool  `json:"recomended"`
}
