export function Detailid({city, ilmPraegu, isLoading}) {
    if (isLoading || !ilmPraegu || !city ) {
        return (
            <div>laeme lehte ... </div>
        )
    }
    return (
        <div>
            <h1>{city.name}</h1>
            <div className="row">
                <div className="col-4">Kellaaeg</div>
                <div className="col-4" > {ilmPraegu.time}  </div>
            </div>
            <div className="row">
                <div className="col-4">Temperatuur</div>
                <div className="col-4" > {ilmPraegu.temperature}  </div>
            </div>
            <div className="row">
                <div className="col-4">Tuule kiirus</div>
                <div className="col-4" > {ilmPraegu.windspeed}  </div>
            </div>
        </div>
    )
}
