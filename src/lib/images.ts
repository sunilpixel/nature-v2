/**
 * Curated photography for WILD ALTITUDE.
 *
 * Every frame here was chosen by eye, not by keyword: the crop, the tonal range and
 * the amount of empty sky each one carries were all weighed against the typography
 * and motion that has to sit on top of it. Ratios and blur placeholders are baked in
 * at build time so nothing ever pops in as an empty rectangle.
 *
 * Sources: Unsplash and Pexels, both free to use under their respective licences.
 */

export type PhotoSource = "unsplash" | "pexels";

export type Photo = {
  readonly key: PhotoKey;
  readonly source: PhotoSource;
  readonly id: string;
  /** Ready-to-use src at the default width. */
  readonly src: string;
  /** Descriptive alt text — these images carry meaning, not decoration. */
  readonly alt: string;
  /** Intrinsic width / height of the source frame. */
  readonly ratio: number;
  readonly width: number;
  readonly height: number;
  /** Tiny inline JPEG used as next/image blurDataURL. */
  readonly blurDataURL: string;
  /** Request the same frame at another width. */
  readonly at: (width: number) => string;
};

const unsplashUrl = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;

const pexelsUrl = (id: string, w: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const url = (source: PhotoSource, id: string, w: number) =>
  source === "unsplash" ? unsplashUrl(id, w) : pexelsUrl(id, w);

const DEFAULT_WIDTH = 2560;

type Raw = { source: PhotoSource; id: string; alt: string; ratio: number; width: number; height: number; blurDataURL: string };

const raw = {
  heroPeak: {
    source: "unsplash",
    id: "1454496522488-7a8e488e8606",
    alt: "Snow-covered Himalayan ridgeline under heavy cloud",
    ratio: 1.5094,
    width: 1200,
    height: 795,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABgAD/8QAIhAAAQQBAgcAAAAAAAAAAAAAAQACAxEEITETFDJRUmGR/8QAFwEAAwEAAAAAAAAAAAAAAAAAAAECA//EABYRAQEBAAAAAAAAAAAAAAAAAAABEf/aAAwDAQACEQMRAD8ATGWNu7hazMrX6h4HpFW5WRjgOMxkvyCudmc7qq+y2kRSnisG8jfqkeM1AAts1qSVJbBj/9k=",
  },
  heroRidge: {
    source: "unsplash",
    id: "1490604001847-b712b0c2f967",
    alt: "Layered blue mountain ridges fading into dusk haze",
    ratio: 2.1583,
    width: 1200,
    height: 556,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAJABQDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAwYA/8QAIhAAAgECBQUAAAAAAAAAAAAAAAECAxEFBhMVITEyUXGB/8QAFwEAAwEAAAAAAAAAAAAAAAAAAAIDBP/EABsRAAMAAgMAAAAAAAAAAAAAAAABAhNRAyEx/9oADAMBAAIRAxEAPwA6ePuXGtH6PvSUbusn6Iseh2mlKa9RBqp7TKaeYrSspSa8mJ59TD4OPQZK2f/Z",
  },
  heroFar: {
    source: "unsplash",
    id: "1444927714506-8492d94b4e3d",
    alt: "Distant grey mountain slopes dissolving into fog",
    ratio: 1.5094,
    width: 1200,
    height: 795,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAYDBAX/xAAeEAABBAIDAQAAAAAAAAAAAAABAAIDBBEhBRJCof/EABUBAQEAAAAAAAAAAAAAAAAAAAED/8QAGBEAAwEBAAAAAAAAAAAAAAAAAAEhUQL/2gAMAwEAAhEDEQA/ANrETRtyglu1o9A5KUpeTsH0qj7UuCe21VLST6wbnclB22/6hJRneTkkoTAp/9k=",
  },
  cloudSea: {
    source: "unsplash",
    id: "1499346030926-9a72daac6c63",
    alt: "An unbroken sea of white cloud seen from above",
    ratio: 1.5,
    width: 1200,
    height: 800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAECAwX/xAAgEAABBAEEAwAAAAAAAAAAAAABAAIDERIEEyFhMUFC/8QAFgEBAQEAAAAAAAAAAAAAAAAAAQAC/8QAGREAAgMBAAAAAAAAAAAAAAAAAAECAxIT/9oADAMBAAIRAxEAPwDst00fhUIomk9JscJOao9KhTjiRd+1rowVaFsRn5QsZp3QyYCiAhGpFmJ//9k=",
  },
  skyCumulus: {
    source: "unsplash",
    id: "1517685352821-92cf88aee5a5",
    alt: "Towering cumulus clouds in bright daylight",
    ratio: 1.3333,
    width: 1200,
    height: 900,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAPABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAQFA//EAB4QAAICAgIDAAAAAAAAAAAAAAECAAMRQQUSBDFR/8QAFgEBAQEAAAAAAAAAAAAAAAAAAwAB/8QAFhEBAQEAAAAAAAAAAAAAAAAAABEB/9oADAMBAAIRAxEAPwBussBmw5+YjCoGU9wFGpKt810RQVAOfYmD8jYz9tYxGg6sGug7JhJScklahepONwmTVcf/2Q==",
  },
  cloudPeak: {
    source: "unsplash",
    id: "1458668383970-8ddd3927deed",
    alt: "A dark rock summit breaking through a floor of cloud",
    ratio: 1.4944,
    width: 1200,
    height: 803,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAMFAv/EACAQAAEEAQQDAAAAAAAAAAAAAAIAAQMRBAUSEzFBVGH/xAAVAQEBAAAAAAAAAAAAAAAAAAAAAf/EABcRAQEBAQAAAAAAAAAAAAAAAAARARL/2gAMAwEAAhEDEQA/ALwwyRjfEPSTBqDymUYw0bdX5VYa29KfmTcGQ2wBurulbqRjkzPXFviE2DNkONierQnRH//Z",
  },
  cloudStorm: {
    source: "unsplash",
    id: "1534088568595-a066f410bcda",
    alt: "Dense storm cloud in charcoal and grey",
    ratio: 0.7762,
    width: 1200,
    height: 1546,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAaABQDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAQCBQYD/8QAIxAAAgEDBAEFAAAAAAAAAAAAAQIAAwQRBRIhMVETFTJBkf/EABcBAAMBAAAAAAAAAAAAAAAAAAABAgP/xAAWEQEBAQAAAAAAAAAAAAAAAAAAEQH/2gAMAwEAAhEDEQA/AHg1KyJqO5xnMl7mlemX2AqPMhfactfG2oR5lHdipZ5XkpNKzW5ubSqd7LzCZg6kwPUIURpaN7uZsP19Sn1S+WuxVs8RZWPrtyf2KXBzUOYjws/yOOoTuAMDiElT/9k=",
  },
  glacier: {
    source: "unsplash",
    id: "1418985991508-e47386d96a71",
    alt: "Wind-scoured glacier ice under a pale blue sky",
    ratio: 1.5,
    width: 1200,
    height: 800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAEDBAUG/8QAHRABAAICAwEBAAAAAAAAAAAAAQIDAAUEERJRE//EABUBAQEAAAAAAAAAAAAAAAAAAAMC/8QAGxEAAgIDAQAAAAAAAAAAAAAAAAECERMhUSP/2gAMAwEAAhEDEQA/AItVqFkfrWxT7nTcY42voe0X5i4U/UYqHblm6iqYeoD3jSlemBGFK0Ztu+8TQgdYY7tZRKxekwyvPgby9P/Z",
  },
  snowField: {
    source: "unsplash",
    id: "1548777123-e216912df7d8",
    alt: "Snow-buried trees seen from directly above",
    ratio: 0.7495,
    width: 1200,
    height: 1601,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAbABQDASIAAhEBAxEB/8QAFwABAQEBAAAAAAAAAAAAAAAAAAQBA//EAB4QAAICAgIDAAAAAAAAAAAAAAABAhEDBCFREjEy/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAL/xAAVEQEBAAAAAAAAAAAAAAAAAAAAEf/aAAwDAQACEQMRAD8Apw66jK2rK8OJ36LMWm4p+SOkMDS6KqYjlBJ8cAveqm/mwKRVRtLoGkqAAB//2Q==",
  },
  snowForest: {
    source: "unsplash",
    id: "1491002052546-bf38f186af56",
    alt: "A frozen conifer stand vanishing into white fog",
    ratio: 1.5645,
    width: 1200,
    height: 767,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAMFAgT/xAAhEAABBAIABwAAAAAAAAAAAAABAAIEBQMRBhIhMzRDcf/EABUBAQEAAAAAAAAAAAAAAAAAAAEA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8Avstorm7GZuvqXlvIrPYCmimhA9MIC2KmEB2GlISn8Q4OY6chd5poG/HahKf/2Q==",
  },
  snowCabin: {
    source: "unsplash",
    id: "1517299321609-52687d1bc55a",
    alt: "A small wooden hut alone in deep snow",
    ratio: 1.5,
    width: 1200,
    height: 800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAECAwb/xAAdEAACAgIDAQAAAAAAAAAAAAAAAQIDETEEEiFR/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAH/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwDWxti1sJWpLz0SpivorK10eG0UVu+WdICS40HFZb0AH//Z",
  },
  alpine: {
    source: "unsplash",
    id: "1478827387698-1527781a4887",
    alt: "Granite spires above a turquoise glacial lake",
    ratio: 1.5,
    width: 1200,
    height: 800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAMFAf/EACAQAAIBAwQDAAAAAAAAAAAAAAECAAMEERMhUWEFEnH/xAAVAQEBAAAAAAAAAAAAAAAAAAACA//EABsRAAMAAgMAAAAAAAAAAAAAAAABAgMSEyEx/9oADAMBAAIRAxEAPwB1K8s1wmiGHONzHV2tmQOtFieAJKoXCKdqK7dzbjyFRgAo9PhieRz6SlbLoa99aoxXSIx1CTHqFmzCT57HpJ//2Q==",
  },
  granite: {
    source: "unsplash",
    id: "1426604966848-d7adac402bff",
    alt: "A sheer granite wall rising behind dark pines",
    ratio: 1.5,
    width: 1200,
    height: 800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAQFBv/EACEQAAICAgEEAwAAAAAAAAAAAAECAAMEERIUISNBQlFh/8QAFgEBAQEAAAAAAAAAAAAAAAAAAAID/8QAGREAAgMBAAAAAAAAAAAAAAAAABIBAxET/9oADAMBAAIRAxEAPwBsUYlVjVF0VEH37ieYlBrs6dxtBskTN0Wl2JbZJ/ZTrpVk3thyHcAzObVKXSdZkXcz5DCPnGqHxhHYIf/Z",
  },
  mountainQuiet: {
    source: "unsplash",
    id: "1483728642387-6c3bdd6c93e5",
    alt: "A single peak in flat teal light before dawn",
    ratio: 1.5094,
    width: 1200,
    height: 795,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAQGAwX/xAAfEAACAgICAwEAAAAAAAAAAAABAgADBBEVISIxUZH/xAAVAQEBAAAAAAAAAAAAAAAAAAABA//EABYRAQEBAAAAAAAAAAAAAAAAAAAREv/aAAwDAQACEQMRAD8AUx8YHXqPJhqw60ZOJbYx2bG3NUyLq+1sb9lKhlQcefkJwufzafBXBA+iEKcv/9k=",
  },
  mountainGraphic: {
    source: "unsplash",
    id: "1486870591958-9b9d0d1dda99",
    alt: "A snow peak standing over a dry high plain",
    ratio: 1.5,
    width: 1200,
    height: 800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAMFAgT/xAAjEAACAgAEBwEAAAAAAAAAAAABAgADBhEikQQUFiExMlFB/8QAFgEBAQEAAAAAAAAAAAAAAAAAAQID/8QAFhEBAQEAAAAAAAAAAAAAAAAAABMU/9oADAMBAAIRAxEAPwDfUvDBDkpB/IunEqh9bZqT88Tk5WrvoG0WaawDoXaZ6FSU2xXQrECpmH2EmLShHqNoQsZP/9k=",
  },
  fallVertical: {
    source: "unsplash",
    id: "1433086966358-54859d0ed716",
    alt: "A tall waterfall dropping through a mossy gorge",
    ratio: 0.6667,
    width: 1200,
    height: 1800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAeABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAMEBf/EACQQAAICAgECBwEAAAAAAAAAAAECAAMEEUEhMQUSExQiIzKR/8QAFwEBAQEBAAAAAAAAAAAAAAAAAgEAA//EABgRAQEBAQEAAAAAAAAAAAAAAAABESEC/9oADAMBAAIRAxEAPwBGPZ5shq2AAlV+xsca6TGx7rUuJddrNLOu0hC92UanGXgxEbACQbCOsJP6CD92ANzCDImK0ZRUd9pVlj6aN60V7jmYnvWHxAl+fc1WJjkHfTmOeOUi7Kgz7K/2EWviLAAMoJhJjcf/2Q==",
  },
  fallWide: {
    source: "unsplash",
    id: "1432405972618-c60b0225b8f9",
    alt: "A wide curtain of falling water over dark basalt",
    ratio: 1.5,
    width: 1200,
    height: 800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAMFBP/EACIQAAICAQQBBQAAAAAAAAAAAAECAAMRBAUSITETFSJBUf/EABYBAQEBAAAAAAAAAAAAAAAAAAIAAf/EABkRAAIDAQAAAAAAAAAAAAAAAAABAhESUf/aAAwDAQACEQMRAD8Aj071ei4s+Sn7m5t1Sz0lC9N5zHrtWltZVKEDP7Ge2afI4rjgeoFCHAuyTZqKmdi1mDnwIS02x6RiWIOT3CWUbR//2Q==",
  },
  mistLake: {
    source: "unsplash",
    id: "1477322524744-0eece9e79640",
    alt: "Mist lifting off a still lake at first light",
    ratio: 1.4218,
    width: 1200,
    height: 844,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAOABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAIFAQb/xAAhEAABBAEDBQAAAAAAAAAAAAACAAEDEQQFEkEVIVFTkf/EABUBAQEAAAAAAAAAAAAAAAAAAAEC/8QAFxEBAQEBAAAAAAAAAAAAAAAAAQACEf/aAAwDAQACEQMRAD8A19ciCMXjiK+bT4msTyydoWIb5UkpxlAR2MNeE2OTRnuK3bhrSjSJdOWeAvTwv9QovU29TIRzU9zf/9k=",
  },
  forestFog: {
    source: "unsplash",
    id: "1418065460487-3e41a6c84dc5",
    alt: "Fog drifting across the crowns of a pine forest",
    ratio: 1.5,
    width: 1200,
    height: 800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAIHBv/EACAQAAICAgEFAQAAAAAAAAAAAAECAAMFEQQSEyExUWH/xAAVAQEBAAAAAAAAAAAAAAAAAAAAAf/EABYRAQEBAAAAAAAAAAAAAAAAAAASAf/aAAwDAQACEQMRAD8A0tuX4lQG7Qd/IleZ41r9KOJOFtdvbEx++6MApI/YlK1R2ydAPlxCTlsjfvRbeoRJT//Z",
  },
  forestPale: {
    source: "unsplash",
    id: "1509316975850-ff9c5deb0cd9",
    alt: "A pale treeline dissolving into low cloud",
    ratio: 0.6667,
    width: 1200,
    height: 1800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAeABQDASIAAhEBAxEB/8QAFwABAQEBAAAAAAAAAAAAAAAAAAEFBv/EAB4QAAICAgIDAAAAAAAAAAAAAAABAhEEBhIxAxVR/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAH/xAAVEQEBAAAAAAAAAAAAAAAAAAAAEf/aAAwDAQACEQMRAD8A61ItETHJBEcUByX0AcMthyl3Is9iyXClKmYlgixqe5y335WDLtgEf//Z",
  },
  forestDark: {
    source: "unsplash",
    id: "1448375240586-882707db888b",
    alt: "Deep forest interior in cold blue shade",
    ratio: 1.5,
    width: 1200,
    height: 800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAFwABAQEBAAAAAAAAAAAAAAAAAAUDBP/EAB8QAAEEAgIDAAAAAAAAAAAAAAEAAgMEEiERMRMiUf/EABYBAQEBAAAAAAAAAAAAAAAAAAABAv/EABcRAQEBAQAAAAAAAAAAAAAAAAABERL/2gAMAwEAAhEDEQA/AIUTc3bVejShJ8ksgDWhSWHBgcO0fZkOsuB8TSy1vNLXEz/UnfYRcBPJRVvl/9k=",
  },
  forestRays: {
    source: "unsplash",
    id: "1425913397330-cf8af2ff40a1",
    alt: "Low sun cutting between tall straight trunks",
    ratio: 1.3333,
    width: 1200,
    height: 900,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAPABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAMGBP/EAB8QAAEEAgIDAAAAAAAAAAAAAAIAAQMRBJESQSEiUf/EABUBAQEAAAAAAAAAAAAAAAAAAAEC/8QAGBEBAQEBAQAAAAAAAAAAAAAAAQARElH/2gAMAwEAAhEDEQA/AEhkSCb8G9C6dbRsuFszU3bqTCaS2uQtpsmXKNWZbQ6wBVsgxsXmUWf5aFGHlSGVuRbQp5fZ0v/Z",
  },
  forestAerial: {
    source: "unsplash",
    id: "1476231682828-37e571bc172f",
    alt: "A road curving through dense forest, seen from the air",
    ratio: 1.3333,
    width: 1200,
    height: 900,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAPABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAIEBv/EAB0QAAICAwADAAAAAAAAAAAAAAECAAMEESFBYYH/xAAVAQEBAAAAAAAAAAAAAAAAAAACAf/EABcRAQADAAAAAAAAAAAAAAAAAAABAiH/2gAMAwEAAhEDEQA/AMzUgJ9StcYWJxfshWwrKUvIXYksEGOIPMIrXknfYQ6T/9k=",
  },
  forestWarm: {
    source: "unsplash",
    id: "1441974231531-c6227db76b6e",
    alt: "Warm light on the floor of a summer forest",
    ratio: 1.5019,
    width: 1200,
    height: 799,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAMFBP/EAB4QAAICAgIDAAAAAAAAAAAAAAECAAMEEQUhEhQy/8QAFgEBAQEAAAAAAAAAAAAAAAAAAwEC/8QAFxEAAwEAAAAAAAAAAAAAAAAAAAERAv/aAAwDAQACEQMRAD8Ax8PbUuJ4sRsIYvIVHTaGSuPZvYVQSAepZtoWqgqCTuFrM0aVaJYaoD6hFtWgY9QiQkZ//9k=",
  },
  eagle: {
    source: "unsplash",
    id: "1557401620-67270b61ea82",
    alt: "A bald eagle soaring against bright cloud",
    ratio: 1.5,
    width: 1200,
    height: 800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAQFAwb/xAAeEAACAgICAwAAAAAAAAAAAAABAgADBBESMQUhUf/EABUBAQEAAAAAAAAAAAAAAAAAAAAC/8QAFhEBAQEAAAAAAAAAAAAAAAAAAAER/9oADAMBAAIRAxEAPwDqVqA9kSfk5RPmMfGq6ALPHnZuB0dHXcSxMCum1rmZrLWOyzS7tRMUdD4ITLkYQP/Z",
  },
  bear: {
    source: "unsplash",
    id: "1568162603664-fcd658421851",
    alt: "A brown bear facing the camera in soft light",
    ratio: 1.3453,
    width: 1200,
    height: 892,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAPABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAMEBf/EACAQAAICAgICAwAAAAAAAAAAAAECABEDBAUhEhMiYXH/xAAWAQEBAQAAAAAAAAAAAAAAAAACAQP/xAAYEQEAAwEAAAAAAAAAAAAAAAAAARExIf/aAAwDAQACEQMRAD8AXyOPG2vj+dBBQuIX0nXGTrvr8kXKbl5CFvxkeDY8yEs1BrTONV9Jma6J+xCaWi6PqoXJuEtyNQ//2Q==",
  },
  fox: {
    source: "unsplash",
    id: "1516934024742-b461fba47600",
    alt: "A red fox at close range, eyes to the lens",
    ratio: 0.6667,
    width: 1200,
    height: 1800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAeABQDASIAAhEBAxEB/8QAGQAAAwADAAAAAAAAAAAAAAAAAAQFAQID/8QAIRAAAgICAgIDAQAAAAAAAAAAAQIAAwQREiETMQVBUXH/xAAWAQEBAQAAAAAAAAAAAAAAAAABAwL/xAAXEQEBAQEAAAAAAAAAAAAAAAAAEQES/9oADAMBAAIRAxEAPwCHjV2Wt409mNqLcOxq0bfNdMJzwrEVDb35PWhHDbtibK9FRvZk7tU5yMfHZeFVihb0HME76hJNyv5n4oSN9aEJupRV8dePU7KASBuI5GVbkqqb7YbH8ml2Q7VED7EVpJ5Ls+hFpewb0XGVbCAw6O4SKycjss3f5CIf/9k=",
  },
  stag: {
    source: "unsplash",
    id: "1484406566174-9da000fda645",
    alt: "A stag with full antlers against autumn bokeh",
    ratio: 0.6696,
    width: 1200,
    height: 1792,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAeABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAQFBgL/xAAjEAACAgICAgEFAAAAAAAAAAABAgADBBESMRMhBSIjMlFh/8QAFwEBAQEBAAAAAAAAAAAAAAAAAQIDBP/EABoRAAIDAQEAAAAAAAAAAAAAAAABAhESIWH/2gAMAwEAAhEDEQA/ANPfn4/iLJch1/ZLszhWnlqsUjsqT1MbiXubRs/Se46WRCSd/uc8mzaKRbFlGb957grH0QYTPHJI/EbEJBVjGD8ZUaOd/IHW+4rmWHIISpCK19bEaW9iBv3sdTut1VeIWG2uhSJtW604lTCUdoffEwhvwaP/2Q==",
  },
  arcticFox: {
    source: "unsplash",
    id: "1470093851219-69951fcbb533",
    alt: "An arctic fox curled on open snow",
    ratio: 1.5,
    width: 1200,
    height: 800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAEFBP/EACEQAAICAQIHAAAAAAAAAAAAAAECABEDBFESFCEjMkKR/8QAFgEBAQEAAAAAAAAAAAAAAAAAAAID/8QAGBEAAwEBAAAAAAAAAAAAAAAAAAEREhP/2gAMAwEAAhEDEQA/AMeLR5HNVQ3i5ZvUEiUR3KB6XtGyjBwKhNHea7dKiJR0z34mEsMWU0CPkI6MZP/Z",
  },
  panorama: {
    source: "unsplash",
    id: "1500534314209-a25ddb2bd429",
    alt: "Range after range of ridges receding into haze",
    ratio: 0.6667,
    width: 1200,
    height: 1800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAeABQDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAMCBAUG/8QAIxAAAgEEAAYDAAAAAAAAAAAAAAEDAgQRURITFSExMkKBkf/EABYBAQEBAAAAAAAAAAAAAAAAAAADAv/EABcRAQEBAQAAAAAAAAAAAAAAAAARAQL/2gAMAwEAAhEDEQA/ANyiBaHK3WhMd9G15X6MV9HsndbnJnIWgF9Rh2AukxxNE/D82vsm73C92ZuQyVRXKr6vPZsCnkAP/9k=",
  },
  riverValley: {
    source: "unsplash",
    id: "1511884642898-4c92249e20b6",
    alt: "A river threading a steep, mist-filled valley",
    ratio: 1.5,
    width: 1200,
    height: 800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAFwABAQEBAAAAAAAAAAAAAAAAAwACBv/EACIQAAEDAgYDAAAAAAAAAAAAAAEAAgMEEQUGEiEiMUFRkf/EABUBAQEAAAAAAAAAAAAAAAAAAAEC/8QAFhEBAQEAAAAAAAAAAAAAAAAAABEB/9oADAMBAAIRAxEAPwBMNzC5/CVwNvKavzIIoyyJvMjtclhY1VTbnb0lr3l9W4dAbI1MHLWSSSOcXG5KlkHSLWHxSFR//9k=",
  },
  storyHut: {
    source: "unsplash",
    id: "1467890947394-8171244e5410",
    alt: "A stone shelter on a bare limestone plateau",
    ratio: 1.5,
    width: 1200,
    height: 800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABgAC/8QAIxAAAQQABAcAAAAAAAAAAAAAAQACBBEDEhMxBRQhMlNxkf/EABUBAQEAAAAAAAAAAAAAAAAAAAEA/8QAFREBAQAAAAAAAAAAAAAAAAAAABH/2gAMAwEAAhEDEQA/AEjJ8do7rWhxKMSQHixvaENkYmFqHMTl6AFbEx+ns2yLtFRpz0fyD6pBxIc4Wd/akUv/2Q==",
  },
  storyDolomites: {
    source: "unsplash",
    id: "1508739773434-c26b3d09e071",
    alt: "Red rock towers catching the last light",
    ratio: 1.5,
    width: 1200,
    height: 800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAMGBf/EACMQAAICAQEJAQAAAAAAAAAAAAECAAMEIRITIjJBU2GBkXH/xAAWAQEBAQAAAAAAAAAAAAAAAAACAQP/xAAZEQACAwEAAAAAAAAAAAAAAAAAARESEwL/2gAMAwEAAhEDEQA/ANZlxlGtqD3EC3D3mwbVB89ZC15NgHMfsYLmc8ZJ9xWcmefMF0Ux+4n2EgGtcHRmA/YS2Yc0f//Z",
  },
  summit: {
    source: "unsplash",
    id: "1506905925346-21bda4d32df4",
    alt: "Sunrise striking high peaks above a valley of cloud",
    ratio: 1.5,
    width: 1200,
    height: 800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAYDBAX/xAAgEAACAQQBBQAAAAAAAAAAAAABAgADBBFxBRIUIWGR/8QAFgEBAQEAAAAAAAAAAAAAAAAAAQID/8QAGREAAwADAAAAAAAAAAAAAAAAAAFhERJx/9oADAMBAAIRAxEAPwCrRu6JYYRsamklzaBAXJXcWFuXAzJO5YjDAEe5o+gnBgbl+ORsdbHQhFo3JB8InyEnFHaH/9k=",
  },
  summitGold: {
    source: "unsplash",
    id: "1469474968028-56623f02e42e",
    alt: "Golden haze over ridges with a single figure on the crest",
    ratio: 1.5056,
    width: 1200,
    height: 797,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAQGAwX/xAAeEAACAgICAwAAAAAAAAAAAAABAwACBBESISIxQf/EABUBAQEAAAAAAAAAAAAAAAAAAAID/8QAGBEAAwEBAAAAAAAAAAAAAAAAAAESESH/2gAMAwEAAhEDEQA/AMcVg0Nx0XVx7M4C3WqT36i7c51GeJ0B8km7YlwobXXvqEn1ZrbU2TCGBaf/2Q==",
  },
  summitWarm: {
    source: "unsplash",
    id: "1495616811223-4d98c6e9c869",
    alt: "Amber sunrise burning through mist over still water",
    ratio: 1.7778,
    width: 1200,
    height: 675,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAMABQDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAUBAgME/8QAIBAAAQQCAQUAAAAAAAAAAAAAAQACAxEEBRIhIjFBUf/EABUBAQEAAAAAAAAAAAAAAAAAAAME/8QAGhEAAwADAQAAAAAAAAAAAAAAAAECAwQSEf/aAAwDAQACEQMRAD8AXa/aMiIuMLuytxGWdrRdJDHE0fVZ45jr6RVrxVdDrLSXhMueXSEhCxMbb8IVCmQeqP/Z",
  },
  leopard: {
    source: "pexels",
    id: "267074",
    alt: "A snow leopard crossing an open, snow-covered forest",
    ratio: 1.6,
    width: 1200,
    height: 750,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAANABQDASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAMFBAb/xAAiEAACAQQCAQUAAAAAAAAAAAABAgQAAwUREiEGEyIjMUH/xAAVAQEBAAAAAAAAAAAAAAAAAAABAP/EABURAQEAAAAAAAAAAAAAAAAAAAAR/9oADAMBAAIRAxEAPwBWFnXIyngp9xG6tZTIbgMhB2wrfbxUZFKogXv7FOkQLEi1wdfzWxQHExcsIlr0gpPe6KvN4vF5H5HopUf/2Q==",
  },
  wolf: {
    source: "pexels",
    id: "27067812",
    alt: "A wolf raising its head to howl in falling snow",
    ratio: 0.6667,
    width: 1200,
    height: 1800,
    blurDataURL: "data:image/jpeg;base64,/9j/2wBDABMNDhEODBMRDxEVFBMXHTAfHRoaHToqLCMwRT1JR0Q9Q0FMVm1dTFFoUkFDX4JgaHF1e3x7SlyGkIV3j214e3b/2wBDARQVFR0ZHTgfHzh2T0NPdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnb/wAARCAAeABQDASIAAhEBAxEB/8QAFwABAQEBAAAAAAAAAAAAAAAABQAEBv/EACQQAAICAQQCAQUAAAAAAAAAAAECAAMEBREhMRITUQYiQWFx/8QAFgEBAQEAAAAAAAAAAAAAAAAAAQIA/8QAFhEBAQEAAAAAAAAAAAAAAAAAABEB/9oADAMBAAIRAxEAPwA2vAHjuK3LbfEzthWNYazWw/e3U6TUtboxS1VKhrF7P4mMXZmXX7Kz4eXQUcmYQQNMp2+6/n+SibaXlqdnCM3ZMoiAFYEEuW3M6f6Zte4EN0g4heC1V9XqsqG3yI7pKV0YbKinlpObdVJhC1m8+AJTHZcFcjYylB//2Q==",
  },
} satisfies Record<string, Raw>;

export type PhotoKey = keyof typeof raw;

function build(key: PhotoKey): Photo {
  const r = raw[key] as Raw;
  return {
    key,
    source: r.source,
    id: r.id,
    src: url(r.source, r.id, DEFAULT_WIDTH),
    alt: r.alt,
    ratio: r.ratio,
    width: r.width,
    height: r.height,
    blurDataURL: r.blurDataURL,
    at: (width: number) => url(r.source, r.id, width),
  };
}

export const photos = Object.fromEntries(
  (Object.keys(raw) as PhotoKey[]).map((k) => [k, build(k)]),
) as Record<PhotoKey, Photo>;

/** Shorthand: `photo("glacier")` reads better inside JSX than `photos.glacier`. */
export const photo = (key: PhotoKey): Photo => photos[key];
