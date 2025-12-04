install:
	@wails build -upx -tags webkit2_41
	@sudo cp -r ./build/bin/movie-dashboard /usr/local/bin/movie-dashboard

copy-binary:
	@sudo cp -r ./build/bin/movie-dashboard /usr/local/bin/movie-dashboard
