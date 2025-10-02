basic.forever(function () {
    basic.showLeds(`
        . . . . .
        . # . # .
        . . . . .
        # . . . #
        . # # # .
        `)
})
control.inBackground(function () {
    for (let index = 0; index < 8; index++) {
        led.plot(4, 4)
    }
    control.waitForEvent(1, 20)
})
