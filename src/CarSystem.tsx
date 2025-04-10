import {Car, CarStereo} from "./Car.ts";
import parse from 'html-react-parser';
export default class CarSystem {
    private car: Car;
    private carStereo: CarStereo;

    constructor(carName: string, radioStation: string) {
        this.car = new Car(carName);
        this.carStereo = new CarStereo(radioStation);
    }

    public drive() { return parse(this.car.drive()); }
    public stop(){ return parse(this.car.stop()); }
    public turn(dir: string) { return parse(this.car.turn(dir)); }
    public radio() { return parse(this.carStereo.radio()); }
    public MP3() { return parse(this.carStereo.MP3()); }
}
