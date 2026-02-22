let Abrir = 0
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P2) == 1 && Abrir == 0) {
        basic.showIcon(IconNames.Rollerskate)
        Abrir = 1
        pins.digitalWritePin(DigitalPin.P1, 1)
        basic.pause(600)
        pins.digitalWritePin(DigitalPin.P1, 0)
        basic.pause(5000)
    } else if (pins.digitalReadPin(DigitalPin.P2) == 1) {
        Abrir = 1
        basic.showIcon(IconNames.Yes)
        basic.pause(5000)
    } else if (pins.digitalReadPin(DigitalPin.P2) == 0 && Abrir == 1) {
        Abrir = 0
        basic.showIcon(IconNames.No)
        pins.digitalWritePin(DigitalPin.P0, 1)
        basic.pause(600)
        pins.digitalWritePin(DigitalPin.P0, 0)
        basic.pause(700)
        basic.clearScreen()
    }
    basic.pause(1000)
})
