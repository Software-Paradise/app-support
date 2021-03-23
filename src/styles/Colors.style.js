const Colors = {
    primary: '#8B164C',
    Black: '#1d1d1d',
    LightGray: '#999999',
    Gray: '#707070',
    shadowColor: 'lightgray',
    backgroundColor: '#fff',
    white: '#fff',
    yelow: '#f39c12',
    red: '#ff392e',

    /**
     * Convert hex code to rgb
     * @param {String} hex
     * @return {Object}
     */
    hexToRgb(hex) {
        if (typeof hex !== 'string') {
            throw String('hexToRgb: hex value is not string')
        }

        // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
        const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i

        hex = hex.replace(shorthandRegex, (m, r, g, b) => {
            return r + r + g + g + b + b
        })

        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)

        if (!result) {
            return hex
        }

        const r = parseInt(result[1] || 0, 16)
        const g = parseInt(result[2] || 0, 16)
        const b = parseInt(result[3] || 0, 16)

        const _values = { r, g, b }
        _values.toString = () => {
            return `rgb(${r}, ${g}, ${b})`
        }

        return _values
    },

    /**
     * Convert RGB to hex code
     * @param {Number} r
     * @param {Number} g
     * @param {Number} b
     * @return {String}
     */
    rgbToHex(r, g, b) {
        return (
            '#' +
            ((1 << 24) + (r << 16) + (g << 8) + b)
                .toString(16)
                .toUpperCase()
                .slice(1)
        )
    },

    /**
     * Return rgba declaration
     * @param {Object|String} color
     * @param {Number} alpha
     * @return {String}
     */
    rgba(color, alpha = 1) {
        if (['object', 'string'].indexOf(typeof color) === -1) {
            throw String('rgba: invalid color value')
        }

        const { r, g, b } =
            typeof color === 'object' ? color : this.hexToRgb(color)

        return `rgba(${r}, ${g}, ${b}, ${alpha})`
    },

    /**
     * Aclara u oscurece un color hexadecimal. Para aclarar, se pasa un
     * número positivo y un valor negativo para oscurecer
     * @param {String} hexColor
     * @param {Number} percent
     */
    shade(hexColor, percent = 0) {
        const _rgb = this.hexToRgb(hexColor)

        if (typeof _rgb === 'string') {
            return _rgb
        }

        const { r, g, b } = _rgb

        const _percent = 100 + percent
        const R = parseInt((r * _percent) / 100)
        const G = parseInt((g * _percent) / 100)
        const B = parseInt((b * _percent) / 100)

        return this.rgbToHex(
            R < 255 ? R : 255,
            G < 255 ? G : 255,
            B < 255 ? B : 255
        )
    },
}

export default Colors
