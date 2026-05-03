enum RadioMessage {
    message1 = 49434,
    왼쪽 = 7197,
    오른쪽 = 45007,
    앞으로 = 56190,
    뒤로 = 56956
}
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 0) {
        방향상태 = 0
        Microbit_Car.Car_Sport(Microbit_Car.enCAR_STATE.STOP, 0)
        basic.showString("S")
    } else if (receivedNumber == 1) {
        방향상태 = 1
        Microbit_Car.Car_Sport(Microbit_Car.enCAR_STATE.RUN, 800)
        basic.showString("F")
    } else if (receivedNumber == 2) {
        방향상태 = 2
        Microbit_Car.Car_Sport(Microbit_Car.enCAR_STATE.BACK, 400)
        basic.showString("B")
    } else if (receivedNumber == 3) {
        방향상태 = 3
        Microbit_Car.Car_Sport(Microbit_Car.enCAR_STATE.LEFT_SPIN, 400)
        basic.showString("L")
    } else if (receivedNumber == 4) {
        방향상태 = 4
        Microbit_Car.Car_Sport(Microbit_Car.enCAR_STATE.RIGHT_SPIN, 400)
        basic.showString("R")
    } else if (receivedNumber == 5) {
        servos.P0.setAngle(90)
    } else if (receivedNumber == 6) {
        servos.P0.setAngle(140)
    } else if (receivedNumber == 7) {
        if (방향상태 == 1) {
            Microbit_Car.Car_Sport(Microbit_Car.enCAR_STATE.BACK, 800)
            basic.pause(50)
        }
        if (방향상태 == 2) {
            Microbit_Car.Car_Sport(Microbit_Car.enCAR_STATE.RUN, 400)
            basic.pause(50)
        }
        if (방향상태 == 3) {
            Microbit_Car.Car_Sport(Microbit_Car.enCAR_STATE.RIGHT_SPIN, 400)
            basic.pause(50)
        }
        if (방향상태 == 4) {
            Microbit_Car.Car_Sport(Microbit_Car.enCAR_STATE.LEFT_SPIN, 400)
            basic.pause(50)
        }
        Microbit_Car.Car_Sport(Microbit_Car.enCAR_STATE.STOP, 0)
        방향상태 = 0
        basic.showString("S")
    }
})
let 방향상태 = 0
radio.setGroup(1)
servos.P0.setAngle(140)
Microbit_Car.Set_WS2812_RGB_ALL(Microbit_Car.enWS2812_State.Open, Microbit_Car.enColor_WS2812.Blue)
