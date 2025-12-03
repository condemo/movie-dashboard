install:
	@wails build -upx
	@cp -r ./build/bin/movie-dashboard ~/software/moviehub-dashboard/
	@cp -r ./.prod.env ~/.local/share/movie-dashboard/.env
