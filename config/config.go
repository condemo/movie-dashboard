package config

import (
	"flag"
	"log"
	"os"
	"path"

	"github.com/BurntSushi/toml"
)

var BACK_URL string = "http://192.168.3.54:"

type Config struct {
	SelectedTheme Theme `toml:"theme"`
}

var defaultConfig = Config{
	SelectedTheme: Night,
}

var MainConfig *Config

func initConf() *Config {
	c := &Config{}
	f, err := os.Open(configFile)
	if err != nil {
		log.Fatal(err)
	}

	defer func() {
		err := f.Close()
		if err != nil {
			log.Fatal(err)
		}
	}()

	_, err = toml.NewDecoder(f).Decode(c)
	if err != nil {
		log.Fatal(err)
	}

	return c
}

func (c *Config) Save() error {
	f, err := os.Create(configFile)
	if err != nil {
		return err
	}
	defer func() {
		err = f.Close()
		if err != nil {
			log.Fatal(err)
		}
	}()

	err = toml.NewEncoder(f).Encode(c)
	if err != nil {
		return err
	}
	return nil
}

var (
	configFolder string
	configFile   string
)

func init() {
	port := flag.String("bport", "5200", "backend port")
	flag.Parse()

	BACK_URL = BACK_URL + *port

	cFolder, err := os.UserConfigDir()
	if err != nil {
		log.Fatal("error loading user config dir -> ", err)
	}

	configFolder = path.Join(cFolder, "movie-dashboard")
	configFile = path.Join(configFolder, "config.toml")

	err = checkFolder(configFolder)
	if err != nil {
		log.Fatal("error checking folder -> ", err)
	}

	err = checkFile(configFile)
	if err != nil {
		log.Fatal(err)
	}

	MainConfig = initConf()
}

type Theme string

const (
	Light Theme = "cupcake"
	Night Theme = "business"
)

func checkFolder(f string) error {
	if _, err := os.Stat(f); os.IsNotExist(err) {
		err = os.Mkdir(f, os.FileMode(0o744))
		if err != nil {
			return err
		}
	}
	return nil
}

func checkFile(f string) error {
	if _, err := os.Stat(f); os.IsNotExist(err) {
		f, err := os.Create(f)
		if err != nil {
			return err
		}
		defer func() {
			err := f.Close()
			if err != nil {
				log.Fatal(err)
			}
		}()

		err = toml.NewEncoder(f).Encode(&defaultConfig)
		if err != nil {
			return err
		}
	}
	return nil
}
