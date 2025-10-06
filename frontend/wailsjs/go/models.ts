export namespace types {
	
	export class MediaResume {
	    id?: number;
	    type?: string;
	    title?: string;
	    genres?: string;
	    description?: string;
	    thumbnail?: string;
	    fav?: boolean;
	    viewed?: boolean;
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
	        this.rating = source["rating"];
	    }
	}

}

