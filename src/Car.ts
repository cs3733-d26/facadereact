export class Car {
    car: string;

    constructor(myCar: string) {
        this.car = myCar;
    }

    public getCar(): string {
        return this.car;
    }

    public drive(): string {
        // console.log(this.car + " is moving!");
        return `<li>${this.car} is moving!</li>`;
    }

    public stop(): string {
        return `<li>${this.car} is stopping!</li>`;
    }

    public turn(dir: string): string {
        return (`<li>${this.car} is making a ${dir} turn.</li>`);
    }

}

export class CarStereo {
    station: string;
    constructor(myStation: string) {
        this.station = myStation;
    }

    public getStation(): string {
        return this.station;
    }

    public radio(): string {
        return `<li>Listening to station: ${this.station}</li>`;
    }

    public MP3(): string {
        return `<li>Playing an MP3</li>`;
    }
}
