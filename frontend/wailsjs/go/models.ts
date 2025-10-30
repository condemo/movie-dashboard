export namespace config {
	
	export class Config {
	    SelectedTheme: string;
	
	    static createFrom(source: any = {}) {
	        return new Config(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.SelectedTheme = source["SelectedTheme"];
	    }
	}

}

export namespace types {
	
	export class Filter {
	    Fav: boolean;
	    Viewed: boolean;
	    Recomended: boolean;
	
	    static createFrom(source: any = {}) {
	        return new Filter(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.Fav = source["Fav"];
	        this.Viewed = source["Viewed"];
	        this.Recomended = source["Recomended"];
	    }
	}
	export class Media {
	    id?: number;
	    type?: string;
	    title?: string;
	    year?: number;
	    firstAir?: number;
	    genres?: string;
	    seasons?: number;
	    caps?: number;
	    description?: string;
	    rating?: number;
	    runtime?: number;
	    image?: string;
	    fav?: boolean;
	    viewed?: boolean;
	    recomended?: boolean;
	    thumbnail?: string;
	
	    static createFrom(source: any = {}) {
	        return new Media(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.type = source["type"];
	        this.title = source["title"];
	        this.year = source["year"];
	        this.firstAir = source["firstAir"];
	        this.genres = source["genres"];
	        this.seasons = source["seasons"];
	        this.caps = source["caps"];
	        this.description = source["description"];
	        this.rating = source["rating"];
	        this.runtime = source["runtime"];
	        this.image = source["image"];
	        this.fav = source["fav"];
	        this.viewed = source["viewed"];
	        this.recomended = source["recomended"];
	        this.thumbnail = source["thumbnail"];
	    }
	}
	export class MediaResume {
	    id?: number;
	    type?: string;
	    title?: string;
	    genres?: string;
	    description?: string;
	    thumbnail?: string;
	    fav?: boolean;
	    viewed?: boolean;
	    recomended?: boolean;
	    rating?: number;
	
	    static createFrom(source: any = {}) {
	        return new MediaResume(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.type = source["type"];
	        this.title = source["title"];
	        this.genres = source["genres"];
	        this.description = source["description"];
	        this.thumbnail = source["thumbnail"];
	        this.fav = source["fav"];
	        this.viewed = source["viewed"];
	        this.recomended = source["recomended"];
	        this.rating = source["rating"];
	    }
	}

}

