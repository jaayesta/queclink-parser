'use strict'

const langEs = require('./messages/es.json')
const langEn = require('./messages/en.json')
const langs = { es: langEs, en: langEn }

/*
  Data patterns

  The body is matched with [\s\S] and not with . because reports that carry an
  arbitrary binary payload (GTDTT transparent serial data, GTSVR) may contain
  0x0A/0x0D bytes, and . never matches a line terminator in JavaScript.

  `buffer` is a prefix test over the command token (+BUFF vs +RESP), used by the
  device parsers to flag history reports; `bufferMessage` is the full frame test
  used to detect and route incoming data.
*/
const patterns = {
  message: /^\+RESP[\s\S]+\$$/,
  buffer: /^\+BUFF/,
  bufferMessage: /^\+BUFF[\s\S]+\$$/,
  ack: /^\+ACK[\s\S]+\$$/,
  nack: /^\+NACK[\s\S]+\$$/,
  heartbeat: /^\+ACK:GTHBD[\s\S]+\$$/
}

/*
  Possible NACK Causes
*/
const nackCauses = {
  0: 'Clave o parámetros incorrectos',
  1: 'Comando no soportado',
  2: 'Comando no permitido en este momento'
}

/*
  Homologued devices
*/
const devices = {
  52: 'GL50',
  55: 'GL50B',
  '02': 'GL200',
  '04': 'GV200',
  '06': 'GV300',
  '08': 'GMT100',
  '09': 'GV50P', // GV50 Plus
  '0F': 'GV55',
  50: 'GV55W',
  10: 'GV55 LITE',
  11: 'GL500',
  '1A': 'GL300',
  '1F': 'GV500',
  '5E': 'GV500MAP',
  25: 'GV300', // New Version
  35: 'GV200', // New Version
  27: 'GV300W',
  '2F': 'GV55', // New Version
  30: 'GL300', // New Version
  36: 'GV500', // New Version
  '2C': 'GL300W', // New version
  '3F': 'GMT100', // New version
  F8: 'GV800W',
  41: 'GV75W',
  FC: 'GV600W',
  '6E': 'GV310LAU',
  74: 'GV350CEU',
  802004: 'GV58LAU',
  802006: 'GV57CG',
  802014: 'GV75CG',
  C301: 'GL533CG',
  802021: 'GV30CAU',
  '80201C': 'GV30CAU'
}

/*
  Possible device's motions states
*/
const states = {
  16: 'Tow',
  '1A': 'Fake Tow',
  11: 'Ignition Off Rest',
  12: 'Ignition Off Moving',
  21: 'Ingition On Rest',
  22: 'Ignition On Moving',
  41: 'Sensor Rest',
  42: 'Sensor Motion',
  '': 'Unknown'
}

/*
  Possible OBDII Protoccols
*/
const OBDIIProtocols = {
  0: 'Unknown',
  1: 'J1850 PWM',
  2: 'J1850 VPW',
  3: 'ISO 9141-2',
  4: 'ISO 14230',
  5: 'ISO 14230',
  6: 'ISO 15765',
  7: 'ISO 15765',
  8: 'ISO 15765',
  9: 'ISO 15765',
  A: 'J1939'
}

/*
  Possible Uart Devices
*/
const uartDeviceTypes = {
  0: 'No device',
  1: 'Digit Fuel Sensor',
  2: 'AC100 1 Wire Bus',
  5: 'CANBUS device',
  6: 'AU100 device',
  7: 'RF433 accessory'
}

/*
  Possible Data Types for DTT
*/
const dataTypes = {
  0: 'Binary',
  1: 'Hexadecimal'
}
/*
  Possible Network Types
*/
const networkTypes = {
  0: '2G',
  1: '3G',
  2: '4G',
  99: 'Unknow'
}

/*
  Network Types of GV310LAU, GV58LAU and GV30CAU (INF)
*/
const lteNetworkTypes = {
  0: 'Unregistered',
  1: 'EGPRS',
  2: 'WCDMA',
  3: 'LTE'
}

/*
  Possible Jammed Network Types
*/
const jammingNetworkTypes = {
  1: '2G',
  2: '4G',
  3: '2G, 3G y 4G',
  4: '3G',
  5: '2G y 3G',
  6: '2G, 3G y 4G (prioridad 3G)'
}

/*
  GV30CAU: el modo de red del jamming solo puede ser EGPRS/GSM, LTE o ambos
*/
const gv30cauJammingNetworkTypes = {
  1: '2G',
  2: '4G',
  3: '2G y 4G'
}

/*
  Possible GPS Antena Status
*/
const externalGPSAntennaOptions = {
  0: 'Working',
  1: 'Detected in open circuit state',
  3: 'Unknow state',
  '': 'Unknow'
}

/*
  Possible GPS Signal Strength
*/
const gpsSignalStrength = {
  0: 'Unknown',
  1: 'Great',
  2: 'Good',
  3: 'Normal',
  4: 'Weak'
}

/*
  Possible Peer roles in Bluetooth
*/
const peerRoles = {
  0: 'Master',
  1: 'Slave'
}

/*
  Possible Peer addesses type for Bluetooth
*/
const peerAddressesTypes = {
  0: 'Public',
  1: 'Random'
}

/*
  Possible Reasons for bluetooth disconnection
*/
const disconnectionReasons = {
  0: 'Normal',
  4: 'Device  pairing fails'
}

/*
  Possible Accesories Types of Bluetooth
*/
const bluetoothAccessories = {
  0: 'No bluetooth Accessory',
  1: 'Escort sensor',
  2: 'Beacon temperature sensor',
  3: 'Bluetooth beacon accessory',
  4: 'BLE CAN100',
  6: 'Beacon Multi-Functional Sensor',
  7: 'Technoton Accesory',
  8: 'BLE I/O expander',
  10: 'Fuel or angle sensor',
  11: 'Magnet Sensor',
  12: 'BLE TPMS sensor',
  13: 'Relay Sensor'
}

/*
  Possible Accesories Models for Bluetooth Accessories
*/
const bluetoothModels = {
  1: {
    0: 'TD_BLE fuel sensor',
    3: 'Angle sensor'
  },
  2: {
    0: 'WTS300 (Temperature sensor)',
    1: 'Temperature ELA'
  },
  4: {
    0: 'BLE CAN100'
  },
  6: {
    2: 'WTH300 (Temperature and Humidity Sensor)',
    3: 'RHT ELA (Temperature and Humidity Sensor)',
    4: 'WMS301 (Door Sensor with embedded Temperature and Humidity Sensor)',
    5: 'WTH301 (Temperature and Humidity Sensor)'
  },
  7: {
    0: 'DUT-E S7',
    1: 'DFM 100S7',
    2: 'DFM 250DS7',
    3: 'GN0M DDE S7',
    4: 'GNOM DP S7'
  },
  8: {
    0: 'WBC300'
  },
  10: {
    0: 'Fuel Sensor',
    1: 'Angle Sensor'
  },
  11: {
    0: 'MAG ELA (Door Sensor)'
  },
  12: {
    0: 'ATP100/ATP102'
  },
  13: {
    0: 'WRL300 (Bluetooth Relay)'
  }
}

/*
  BLE Temp & Hum sensors
*/
const bleTempHumSensors = {
  AC100: '0',
  WTH300: '2',
  'RHT ELA': '3',
  WMS301: '4',
  WTH301: '5'
}

/*
  Possible Beacon ID Models
*/
const beaconModels = {
  0: 'WKF300',
  1: 'iBeacon E6',
  2: 'ID ELA',
  4: 'WID310',
  10: 'WID330'
}

/*
  Possible Beacon Types
*/
const beaconTypes = {
  0: 'ID',
  1: 'iBeacon',
  2: 'Eddystone',
  3: 'Queclink'
}

/*
  Possible Relay BLE config results
*/
const relayBLEResults = {
  0: 'Success',
  1: 'Error connecting',
  2: 'Incorrect BLE password',
  3: 'Error updating BLE password',
  4: 'Error'
}

const relayBLEErrors = {
  'Error connecting': 'error de conexión',
  'Incorrect BLE password': 'contraseña BLE incorrecta',
  'Error updating BLE password': 'error al actualizar contraseña BLE',
  Error: 'error'
}

/*
  Possible Driving Time Related States
*/
const dTimeStates = {
  0: 'normal',
  1: '04h_15min',
  2: '04h_30min',
  3: '08h_45min',
  4: '09h_00min',
  5: '15h_45min',
  6: '16h_00min',
  7: 'other'
}

/*
  Possible Driving Working States
*/
const dWorkingStates = {
  0: 'normal',
  1: 'rest',
  2: 'work',
  3: 'driving'
}

/*
  Possible Driving Working State in Expansion
*/
const dWorkingStatesExpansion = {
  0: 'rest',
  1: 'available',
  2: 'work',
  3: 'driving',
  4: 'reserved',
  5: 'reserved',
  6: 'invalid data',
  7: 'invalid data'
}

/*
  Possible Jamming Sate Types
*/
const jammingSateTypes = {
  0: 'Unknown',
  1: 'No significan jamming',
  2: 'Potencial for interference',
  3: 'Interference visible and no fix'
}

/*
  Possible port N Types for AU100
*/
const portNTypes = {
  0: 'Deshabilitado',
  1: 'RS232',
  3: '1-wire'
}

/*
  GNSS Trigger Types
*/
const gnssTriggerTypes = {
  0: 'Tiempo',
  1: 'Esquina',
  2: 'Distancia',
  3: 'Kilometraje',
  4: 'Óptimo (tiempo y distancia)'
}

/*
  MCC List
*/
const latamMcc = {
  716: 'Perú',
  722: 'Argentina',
  724: 'Brasil',
  730: 'Chile',
  732: 'Colombia',
  736: 'Bolivia',
  740: 'Ecuador',
  744: 'Paraguay',
  748: 'Uruguay',
  default: 'Desconocido'
}

/*
  Gets the Queclink Device Type
*/
const getDevice = raw => {
  raw = raw.substr(0, raw.length - 1)
  const parsedData = raw.split(',')
  const protocol = getProtocolVersion(parsedData[1])
  return protocol.deviceType
}

/*
  Gets the protocol version
*/
const getProtocolVersion = protocol => {
  let deviceType
  let deviceVersion
  // 4 hex characters of the version (major, minor). GL533CG has none
  let versionHex = null
  if (
    ['802004', '802006', '802014', '802021', '80201C'].includes(
      protocol.substring(0, 6)
    )
  ) {
    deviceType = Object.hasOwn(devices, protocol.substring(0, 6))
      ? devices[protocol.substring(0, 6)]
      : null
    versionHex = protocol.substring(6, 10)
    deviceVersion = `${parseInt(protocol.substring(6, 8), 16)}.${parseInt(
      protocol.substring(8, 10),
      16
    )}`
  } else if (['C301'].includes(protocol.substring(0, 4))) {
    deviceType = Object.hasOwn(devices, protocol.substring(0, 4))
      ? devices[protocol.substring(0, 4)]
      : null
    deviceVersion = parseInt(protocol.substring(4, 8), 16)
  } else {
    deviceType = Object.hasOwn(devices, protocol.substring(0, 2))
      ? devices[protocol.substring(0, 2)]
      : null
    versionHex = protocol.substring(2, 6)
    deviceVersion = `${parseInt(protocol.substring(2, 4), 16)}.${parseInt(
      protocol.substring(4, 6),
      16
    )}`
  }
  const result = {
    raw: protocol,
    deviceType,
    version: deviceVersion
  }
  if (versionHex !== null) {
    /*
      `version` is kept as it was ('13.2' for 0D02). major, minor and name
      follow the Queclink rule, 2 digits for the minor: 0D02 is '13.02'.
    */
    const hexVersion = getHexVersion(versionHex)
    result.major = hexVersion ? hexVersion.major : null
    result.minor = hexVersion ? hexVersion.minor : null
    result.name = hexVersion ? hexVersion.name : null
  }
  return result
}
/*
  Gets the software/hardware version
*/
const getVersion = hexVersion => {
  if (hexVersion === '') {
    return 'no disponible'
  }
  const X = parseInt(hexVersion.substring(0, 2), 16)
  const Y = parseInt(hexVersion.substring(2, 4), 16)
  return `${X}.${Y}`
}

const pad2 = n => n.toString().padStart(2, '0')

/*
  Queclink version of 4 hex characters: 2 for major and 2 for minor, as in
  "0101 means 1.01" and "010A means 1.10". Empty gives null; anything that
  is not 4 hex characters keeps raw and leaves the rest null.
*/
const getHexVersion = raw => {
  if (raw === '' || raw === null || typeof raw === 'undefined') return null
  if (!/^[0-9A-Fa-f]{4}$/.test(raw)) {
    return { raw, major: null, minor: null, name: null }
  }
  const major = parseInt(raw.substring(0, 2), 16)
  const minor = parseInt(raw.substring(2, 4), 16)
  return { raw, major, minor, name: `${major}.${pad2(minor)}` }
}

/*
  Device firmware version. With 6 hex characters it carries the branch:
  branch, major and minor, as in "000101 means R00A01V01" (each part in
  decimal). With 4 characters it is read as getHexVersion, without branch.
*/
const getFirmwareName = raw => {
  if (raw === '' || raw === null || typeof raw === 'undefined') return null
  if (/^[0-9A-Fa-f]{6}$/.test(raw)) {
    const [branch, major, minor] = [0, 2, 4].map(i =>
      parseInt(raw.substring(i, i + 2), 16)
    )
    return `R${pad2(branch)}A${pad2(major)}V${pad2(minor)}`
  }
  const version = getHexVersion(raw)
  return version.name
}

/*
  Fields of +RESP:GTATI, in the order they come in the message, with the
  ATI Mask bit that enables each one (AT+GTRTO 1C). GV310LAU, GV58LAU and
  GV57CG share the order; a model only sends the items it supports.
*/
const atiFields = [
  { bit: 0, key: 'firmwareVersion' },
  { bit: 12, key: 'hardwareVersion', version: true },
  { bit: 4, key: 'btFirmwareVersion', version: true },
  { bit: 5, key: 'btBootVersion', version: true },
  { bit: 8, key: 'mcuVersion', version: true },
  { bit: 9, key: 'mcuBootVersion', version: true },
  { bit: 18, key: 'flashId' },
  { bit: 19, key: 'sensorId' },
  { bit: 20, key: 'modemImei' }
]

/*
  Parses +RESP:GTATI: ATI Mask, the fields it enables, Send Time, Count.
*/
const getAti = parsedData => {
  const atiMask = parsedData[4] !== '' ? parsedData[4] : null
  const mask = atiMask !== null ? parseInt(atiMask, 16) : 0
  const ati = { atiMask }
  let index = 5
  atiFields.forEach(field => {
    if (Math.floor(mask / 2 ** field.bit) % 2 === 1) {
      const value = parsedData[index]
      index += 1
      ati[field.key] = field.version
        ? getHexVersion(value)
        : value !== '' && typeof value !== 'undefined'
          ? value
          : null
    } else {
      ati[field.key] = null
    }
  })
  ati.firmwareName = getFirmwareName(ati.firmwareVersion)
  return ati
}

/*
  Checks if the location has a valid gps position
*/
const checkGps = (lng, lat) => {
  // loc: { type: 'Point', coordinates: [ parseFloat(parsedData[11]), parseFloat(parsedData[12]) ] },
  if (lng !== 0 && lat !== 0 && !isNaN(lng) && !isNaN(lat)) {
    return true
  }
  return false
}

/*
  Returns if the number of satellites is
  included in the report
*/
const includeSatellites = positionAppendMask => {
  return nHexDigit(hex2bin(positionAppendMask), 8)[7] === '1'
}

/*
  Returns if the GNSS trigger is
  included in the report
*/
const includeGnssTrigger = positionAppendMask => {
  return nHexDigit(hex2bin(positionAppendMask), 8)[6] === '1'
}

/*
  Returns if the Status is
  included in the report
*/
const includeStatus = positionAppendMask => {
  return nHexDigit(hex2bin(positionAppendMask), 8)[5] === '1'
}

/*
  Returns if the GNNS Accuracy is
  included in the report
*/
const includeGnnsAccuracy = positionAppendMask => {
  return nHexDigit(hex2bin(positionAppendMask), 8)[4] === '1'
}

/*
  Returns if the Jamming Sate is
  included in the report
*/
const includeJammingSate = positionAppendMask => {
  return nHexDigit(hex2bin(positionAppendMask), 8)[3] === '1'
}

/*
  Gets the temperature from AC100 device in celcious degrees
*/
const getTempInCelciousDegrees = hexTemp => {
  if (hexTemp.substring(0, 4) === 'FFFF') {
    hexTemp = hexTemp.substring(4)
  }
  const binTemp = nHexDigit(hex2bin(hexTemp), 16)
  if (binTemp.substring(0, 5) === '11111') {
    // Negative value
    return (parseInt('FFFF', 16) - parseInt(hexTemp, 16) + 1) * -0.0625
  }
  return parseFloat(hex2dec(hexTemp)) * 0.0625
}

/*
  Gets the temperature from BLE devices in celcious degrees
*/
const getBleTempInCelciousDegrees = (device, hexData) => {
  if (typeof hexData !== 'string' || hexData === '') {
    return null
  } else if (device === 'WTH300') {
    const intTemp = parseInt(hexData.substring(0, 2), 16)
    const decTemp = parseInt(hexData.substring(2, 4), 16)
    return intTemp + decTemp / 256
  } else if (['WTH301', 'WMS301'].includes(device)) {
    const intTemp = parseInt(hexData.substring(0, 2), 16)
    const decTemp = parseInt(hexData.substring(2, 4), 16)
    return intTemp + decTemp / 100
  } else if (device === 'ATP100/ATP102') {
    const temp = parseInt(hexData.substring(4, 6), 16)
    return temp - 40
  } else {
    return null
  }
}

/*
  Gets the humidity from BLE devices in rh
*/
const getBleHumidityInRH = (device, hexData) => {
  if (typeof hexData !== 'string' || hexData === '') {
    return null
  }
  const intHum = parseInt(hexData.substring(4, 6), 16)
  const decHum = parseInt(hexData.substring(6, 8), 16)
  if (device === 'WTH300') {
    return intHum + decHum / 256
  } else if (['WTH301', 'WMS301'].includes(device)) {
    return intHum + decHum / 100
  } else {
    return null
  }
}

/*
  Gets the humidity from BLE devices in rh
*/
const getTirePressureInPSI = hexData => {
  if (typeof hexData !== 'string' || hexData === '') {
    return null
  }
  const tirePress = parseInt(hexData.substring(2, 4), 16) * 2.5 // In kPa
  return tirePress / 6.895 // In PSI
}

/*
  Gets the Two's Complement for hex numbers
*/
const getAccelerationMagnitude = (hexNumber, n) => {
  const binNumber = nHexDigit(hex2bin(hexNumber), n * 4)
  if (binNumber.substring(0, 5) !== '11111') {
    return Number(((parseInt(hexNumber, 16) / 82) * 9.80665).toFixed(2))
  }
  return Number(
    (
      (((parseInt('F'.repeat(n), 16) - parseInt(hexNumber, 16) + 1) * -1) /
        82) *
      9.80665
    ).toFixed(2)
  )
}

/*
  Gets the rotation matrix of the 3-axis sensor (GTASC, GTSCS)
*/
const getCalibrationMatrix = (parsedData, start) => {
  const keys = [
    'xForward',
    'yForward',
    'zForward',
    'xSide',
    'ySide',
    'zSide',
    'xVertical',
    'yVertical',
    'zVertical'
  ]
  return Object.fromEntries(
    keys.map((key, i) => [
      key,
      parsedData[start + i] !== '' ? parseFloat(parsedData[start + i]) : null
    ])
  )
}

/*
  Gets fuel consumption from string
*/
const getFuelConsumption = fuelString => {
  try {
    if (
      fuelString.indexOf('NaN') === -1 &&
      fuelString.indexOf('Inf') === -1 &&
      fuelString.indexOf('inf') === -1
    ) {
      return parseFloat(fuelString)
    } else {
      return null
    }
  } catch (e) {
    return null
  }
}

/*
  Returns hormeter in hours from string hourmeter
  in format HHHHH:MM:SS
*/
const getHoursForHourmeter = hourmeter => {
  try {
    const hours = parseInt(hourmeter.split(':')[0], 10)
    const minutes = parseInt(hourmeter.split(':')[1], 10)
    const seconds = parseInt(hourmeter.split(':')[2], 10)
    return hours + (minutes + seconds / 60) / 60
  } catch (e) {
    return null
  }
}

/*
  Returns the dBm signal strength
*/
const getSignalStrength = (networkType, value, hexValue = false) => {
  if (value === 99 || (networkType === 'LTE' && value === 255)) {
    return null
  }

  let calc, dBm
  if (['2G', '3G', 'EGPRS', 'WCDMA'].includes(networkType)) {
    calc = 2 * value - 113
    dBm = calc < -113 ? 0 : calc > -51 ? 100 : calc
  } else if (networkType === '4G' || networkType === 'LTE') {
    calc = (96 / 97) * value - 140
    dBm = calc < -140 ? 0 : calc > -44 ? 100 : calc
  } else if (networkType === 'GSM') {
    calc = value - 110
    dBm = calc < -110 ? 0 : calc > -47 ? 100 : calc
  } else if (networkType === 'GPS') {
    if (hexValue) {
      return gpsSignalStrength[value.toString()]
    } else {
      return null
    }
  } else {
    return null
  }
  return dBm
}

/*
  Returns the percentage of signal strength
*/
/*
  GTINF: CSQ BER (0 = mejor, 7 = peor, 99 = desconocido) como porcentaje de calidad.
*/
const getBerQuality = ber => {
  if (ber === undefined || ber === null || ber === '') return null
  const value = parseInt(ber, 10)
  if (isNaN(value) || value < 0 || value > 7) return null
  return Math.round((100 * (7 - value)) / 7)
}

/*
  GTINF: entradas/salidas digitales en hex (bit 0 = puerto 1). Los bits altos
  opcionales (EIO100) no se usan.
*/
const getInfDigitalPorts = (hex, ports) => {
  const value = hex !== undefined && hex !== '' ? parseInt(hex, 16) : NaN
  const result = {}
  for (let i = ports; i >= 1; i--) {
    result[i] = isNaN(value) ? false : ((value >> (i - 1)) & 1) === 1
  }
  return result
}

const getSignalPercentage = (networkType, value) => {
  if (value === 99 || (networkType === 'LTE' && value === 255)) {
    return null
  }

  let perc
  if (['2G', '3G', 'EGPRS', 'WCDMA'].includes(networkType)) {
    perc = (value / 31) * 100
  } else if (networkType === '4G' || networkType === 'LTE') {
    perc = (value / 97) * 100
  } else if (networkType === 'GSM') {
    perc = (value / 63) * 100
  } else {
    perc = null
  }

  return Math.round((perc + Number.EPSILON) * 100) / 100
}

/*
  Returns the cellphone operator (MNC)
  source: https://es.wikipedia.org/wiki/MCC/MNC
*/
const getMNC = (countryData, opData) => {
  const mcc = parseInt(countryData, 10)
  const mnc = parseInt(opData, 10)
  let operator
  if (mcc === 716) {
    operator =
      mnc === 6
        ? 'Movistar'
        : mnc === 7
          ? 'Nextel'
          : mnc === 10
            ? 'Claro'
            : mnc === 15
              ? 'Viettel'
              : mnc === 17
                ? 'Entel'
                : mnc === 20
                  ? 'Cuy Mobile (Claro)'
                  : 'Desconocido'
  } else if (mcc === 722) {
    operator =
      mnc === 1
        ? 'Tuenti'
        : mnc === 10
          ? 'Movicom'
          : mnc === 20
            ? 'Nextel'
            : mnc === 34
              ? 'Telecom Personal'
              : [310, 320, 330].includes(mnc)
                ? 'Claro'
                : 'Desconocido'
  } else if (mcc === 724) {
    // Incomplete
    operator = [2, 3, 4].includes(mnc)
      ? 'TIM'
      : [5, 6, 12].includes(mnc)
        ? 'Claro'
        : 'Otra'
  } else if (mcc === 730) {
    operator = [1, 10].includes(mnc)
      ? 'Entel'
      : [2, 7].includes(mnc)
        ? 'Movistar'
        : [3, 23].includes(mnc)
          ? 'Claro'
          : mnc === 8
            ? 'VTR (Claro)'
            : mnc === 9
              ? 'WOM'
              : [14, 20, 21, 28].includes(mnc)
                ? 'Otro'
                : 'Desconocido'
  } else if (mcc === 732) {
    operator =
      mnc === 1
        ? 'Telecom'
        : mnc === 2
          ? 'Edatel'
          : mnc === 101
            ? 'Claro'
            : mnc === 103
              ? 'Colombia Móvil'
              : [102, 123].includes(mnc)
                ? 'Movistar'
                : mnc === 360
                  ? 'WOM'
                  : 'Desconocido'
  } else if (mcc === 736) {
    operator =
      mnc === 1
        ? 'Viva Bolivia'
        : mnc === 2
          ? 'Entel'
          : mnc === 3
            ? 'Telecel'
            : mnc === 4
              ? 'Cotas'
              : mnc === 5
                ? 'Comteco'
                : 'Desconocido'
  } else if (mcc === 740) {
    operator =
      mnc === 1
        ? 'Otecel (Movistar)'
        : mnc === 2
          ? 'Conecel (Claro)'
          : mnc === 0
            ? 'Telecsa (CNT'
            : 'Desconocido'
  } else if (mcc === 744) {
    operator =
      mnc === 1
        ? 'Hola Paraguay'
        : mnc === 2
          ? 'AMX Paraguay'
          : mnc === 3
            ? 'Comunicaciones Privadas'
            : mnc === 4
              ? 'Telefónica Celular del Paraguay'
              : mnc === 5
                ? 'Núcleo'
                : 'Desconocido'
  } else if (mcc === 748) {
    operator = [0, 1].includes(mnc)
      ? 'Ancel'
      : mnc === 7
        ? 'Movistar'
        : mnc === 0
          ? 'AMX Wireless'
          : 'Desconocido'
  } else {
    operator = 'Desconocido'
  }
  return {
    country: latamMcc[mcc] || latamMcc.default,
    mnc,
    operator
  }
}

/*
  External power charge status from External Power Voltage (mV), to be spread
  into the status object. The field is empty when it is not reported
  (AT+GTEPS <Sync with FRI> = 0); then the charge key is omitted, because the
  checker treats any present charge key (even null) as a known status.
*/
const getExternalPowerCharge = voltage => {
  const mV =
    voltage === undefined || voltage === null ? NaN : parseFloat(voltage)
  return isNaN(mV) ? {} : { charge: mV > 5 }
}

/*
  Hectometer to Kilometer
*/
const hToKm = data => {
  const h = parseFloat(data.slice(1))
  return parseFloat((h * 0.1).toFixed(2))
}

/*
  Hectometer to Kilometer for values without unit prefix (e.g. CAN range)
*/
const hmToKm = data => {
  const hm = parseFloat(/^[A-Z]/i.test(data) ? data.slice(1) : data)
  return isNaN(hm) ? null : parseFloat((hm * 0.1).toFixed(2))
}

/*
  Parse CAN100 data
*/
const parseCanData = (data, key) => {
  switch (key) {
    case 'ignitionKey':
      return data === '0'
        ? 'ignition_off'
        : data === '1'
          ? 'ignition_on'
          : data === '2'
            ? 'engine_on'
            : null
    case 'totalDistance':
      if (data.slice(0, 1) === 'H') {
        return hToKm(data)
      } else {
        return data
      }
    case 'range':
      // Hectometers without unit prefix
      return hmToKm(data)
    case 'fuelConsumption': {
      // H: L/h, M: L/100km
      const value = parseFloat(/^[A-Z]/i.test(data) ? data.slice(1) : data)
      return isNaN(value) ? null : parseFloat(value.toFixed(2))
    }
    case 'fuelConsumptionUnit':
      return data[0] === 'H'
        ? 'L/h'
        : data[0] === 'M'
          ? 'L/100km'
          : data[0] === 'L'
            ? 'L'
            : null
    case 'tachographDrivingDirection':
      return data === '0' ? 'forward' : 'backward'
    case 'adBlueLevel':
      if (['P', 'L'].includes(data.slice(0, 1))) {
        return parseFloat(parseFloat(data.slice(1)).toFixed(2))
      } else {
        return parseFloat(parseFloat(data).toFixed(2))
      }
    case 'dtcCodeNumber':
      return parseInt(data, 10) // 0-99
    case 'dpfSootLevel':
      return parseFloat(parseFloat(data.slice(2, 6)).toFixed(2))
    case 'dpgSootLevelUnit':
      return data.slice(0, 2) === 'FE'
        ? 'L'
        : data.slice(0, 2) === 'FF'
          ? 'P'
          : '-'
    case 'dtcStatus':
      switch (data) {
        case '00':
          return 'Success'
        case '02':
          return 'No available for this vehicle'
        case '03':
          return 'Unrecognized format'
        case '05':
          return 'Failed'
        case '0A':
          return 'Overflow'
        case '0B':
          return 'DTCs has not been read yet'
        case '0C':
          return 'No available for this vehicle'
        case 'FD':
          return 'Internal error'
        default:
          return 'Unavailable'
      }
    default:
      return data
  }
}

/*
  Driver byte of the CAN tachograph information (bit 7 to bit 0):
  V (validity, 1 = no valid data), R, W1-W0 (working state), C (card),
  T2-T0 (driving time related state)
*/
const getCanTachographDriver = bin => {
  if (!bin || bin[0] === '1') {
    return {
      validDriverData: bin ? false : null,
      insertedDriverCard: null,
      driverWorkingState: null,
      drivingTimeState: null
    }
  }
  return {
    validDriverData: true,
    insertedDriverCard: bin[4] === '1',
    driverWorkingState:
      dWorkingStatesExpansion[parseInt(bin.substring(2, 4), 2)],
    drivingTimeState: dTimeStates[parseInt(bin.substring(5, 8), 2)]
  }
}

/*
  CAN tachograph information: high byte is driver 2, low byte is driver 1
*/
const getCanTachograph = raw => {
  const bin = nHexDigit(hex2bin(raw), raw.length > 2 ? 16 : 8)
  const driver1 = getCanTachographDriver(bin.slice(-8))
  return Object.assign({ raw }, driver1, {
    driver2: bin.length === 16 ? getCanTachographDriver(bin.slice(0, 8)) : null
  })
}

/*
  Get CANbus data
  options.deviceType: 'GV350CEU' | 'GV310LAU' | 'GV58LAU' - when 'GV350CEU', GTCAN uses
  protocol 4.8.1 (extra fields after expansion) and the position block start is detected.
*/
const getCanData = (parsedData, ix, type, options) => {
  options = options || {}
  const isGV350CEU = options && options.deviceType === 'GV350CEU'

  // An empty CAN report mask means no CAN fields are reported
  const canAppendMask = parsedData[ix + 1]
    ? nHexDigit(hex2bin(parsedData[ix + 1]), 32)
    : '0'.repeat(32)

  const vinIx = ix + 1 + parseInt(canAppendMask[31])
  const ignIx = vinIx + parseInt(canAppendMask[30])
  const disIx = ignIx + parseInt(canAppendMask[29])
  const fuelIx = disIx + parseInt(canAppendMask[28])
  // Inverted speed and rpm because of inconsistence in documentation
  const rpmIx = fuelIx + parseInt(canAppendMask[26])
  const spdIx = rpmIx + parseInt(canAppendMask[27])
  const engcIx = spdIx + parseInt(canAppendMask[25])
  const fuelcIx = engcIx + parseInt(canAppendMask[24])
  const fuellIx = fuelcIx + parseInt(canAppendMask[23])
  const rngIx = fuellIx + parseInt(canAppendMask[22])
  const accIx = rngIx + parseInt(canAppendMask[21])
  const enghIx = accIx + parseInt(canAppendMask[20])
  const drvIx = enghIx + parseInt(canAppendMask[19])
  const idltIx = drvIx + parseInt(canAppendMask[18])
  const idlfIx = idltIx + parseInt(canAppendMask[17])
  const axlwIx = idlfIx + parseInt(canAppendMask[16])
  const tacIx = axlwIx + parseInt(canAppendMask[15])
  const indIx = tacIx + parseInt(canAppendMask[14])
  const ligIx = indIx + parseInt(canAppendMask[13])
  const doorIx = ligIx + parseInt(canAppendMask[12])
  const osptIx = doorIx + parseInt(canAppendMask[11])
  const ospeIx = osptIx + parseInt(canAppendMask[10])
  // Value 9 is only for hex report
  const ecscdIx = ospeIx + parseInt(canAppendMask[8]) // Engine Cold Starts Count
  const eascIx = ecscdIx + parseInt(canAppendMask[7]) // Engine All Starts Count
  const esicIx = eascIx + parseInt(canAppendMask[6]) // Engine Starts by Ignition Count
  const tecrIx = esicIx + parseInt(canAppendMask[5]) // Total Engine Engine Cold Running Time
  const hbraIx = tecrIx + parseInt(canAppendMask[4]) // Handbrake Applications During Ride Count
  let elIx = hbraIx + parseInt(canAppendMask[3]) // Electric Report Mask
  const canxIx = isGV350CEU
    ? hbraIx + parseInt(canAppendMask[2])
    : elIx + parseInt(canAppendMask[2]) // CAN Expansion Mask

  // CAN Expansion Mask
  const canExpansionMask =
    canAppendMask[2] === '1' && parsedData[canxIx] !== ''
      ? nHexDigit(hex2bin(parsedData[canxIx]), 32).split('').reverse().join('')
      : '00000000000000000000000000000000'

  const repExpMask =
    canAppendMask[2] === '1'
      ? {
          raw: parsedData[canxIx] ? parsedData[canxIx] : null,
          adBlueLevel: canExpansionMask[0] === '1',
          axleWeight1: canExpansionMask[1] === '1',
          axleWeight3: canExpansionMask[2] === '1',
          axleWeight4: canExpansionMask[3] === '1',
          tachographOverspeedSignal: canExpansionMask[4] === '1',
          tachographVehicleMotionSignal: canExpansionMask[5] === '1',
          tachographDrivingDirection: canExpansionMask[6] === '1',
          analogInputValue: canExpansionMask[7] === '1',
          engineBrakingFactor: canExpansionMask[8] === '1',
          pedalBrakingFactor: canExpansionMask[9] === '1',
          totalAcceleratorKickDown: canExpansionMask[10] === '1',
          totalEffectiveEngineSpeedTime: canExpansionMask[11] === '1',
          totalCruiseControlTime: canExpansionMask[12] === '1',
          totalAcceleratorKickDownTime: canExpansionMask[13] === '1',
          totalBrakeApplications: canExpansionMask[14] === '1',
          tachographDriver1Card: canExpansionMask[15] === '1',
          tachographDriver2Card: canExpansionMask[16] === '1',
          tachographDriver1Name: canExpansionMask[17] === '1',
          tachographDriver2Name: canExpansionMask[18] === '1',
          registrationNumber: canExpansionMask[19] === '1',
          expansionInformation: canExpansionMask[20] === '1',
          rapidBrakings: canExpansionMask[21] === '1',
          rapidAccelerations: canExpansionMask[22] === '1',
          engineTorque: canExpansionMask[23] === '1',
          serviceDistance: canExpansionMask[24] === '1',
          ambientTemperature: canExpansionMask[25] === '1',
          dtcCodes: canExpansionMask[28] === '1',
          gaseousFuelLevel: canExpansionMask[29] === '1',
          tachographInfoExpansion: canExpansionMask[30] === '1',
          canReportExpansionMask1: canExpansionMask[31] === '1'
        }
      : null

  const adbIx = canxIx + parseInt(canExpansionMask[0])
  const ax1Ix = adbIx + parseInt(canExpansionMask[1])
  const ax3Ix = ax1Ix + parseInt(canExpansionMask[2])
  const ax4Ix = ax3Ix + parseInt(canExpansionMask[3])
  const tosIx = ax4Ix + parseInt(canExpansionMask[4])
  const tvmIx = tosIx + parseInt(canExpansionMask[5])
  const tddIx = tvmIx + parseInt(canExpansionMask[6])
  const aivIx = tddIx + parseInt(canExpansionMask[7])
  const ebrIx = aivIx + parseInt(canExpansionMask[8])
  const pbrIx = ebrIx + parseInt(canExpansionMask[9])
  const ackIx = pbrIx + parseInt(canExpansionMask[10])
  const eesIx = ackIx + parseInt(canExpansionMask[11])
  const crcIx = eesIx + parseInt(canExpansionMask[12])
  const acktIx = crcIx + parseInt(canExpansionMask[13])
  const braIx = acktIx + parseInt(canExpansionMask[14])
  const tdc1Ix = braIx + parseInt(canExpansionMask[15])
  const tdc2Ix = tdc1Ix + parseInt(canExpansionMask[16])
  const tdn1Ix = tdc2Ix + parseInt(canExpansionMask[17])
  const tdn2Ix = tdn1Ix + parseInt(canExpansionMask[18])
  const regIx = tdn2Ix + parseInt(canExpansionMask[19])
  const expbIx = regIx + parseInt(canExpansionMask[20])
  const rbrIx = expbIx + parseInt(canExpansionMask[21])
  const racIx = rbrIx + parseInt(canExpansionMask[22])
  const etqIx = racIx + parseInt(canExpansionMask[23])
  const sdIx = etqIx + parseInt(canExpansionMask[24])
  const atIx = sdIx + parseInt(canExpansionMask[25])
  const dtcIx =
    canExpansionMask[28] === '1'
      ? atIx + 1 + parseCanData(canExpansionMask[28], 'dtcCodeNumber') // Revisar
      : atIx
  const gflIx = dtcIx + parseInt(canExpansionMask[29])
  const tieIx = gflIx + parseInt(canExpansionMask[30])
  const crm1Ix = tieIx + parseInt(canExpansionMask[31])

  // DTC Codes
  const dtcCodeNumber = parseCanData(parsedData[dtcIx], 'dtcCodeNumber')
  const dtcArray = dtcCodeNumber
    ? Array.from({ length: dtcCodeNumber }, (_, i) => i)
    : []
  const dtcCodes =
    dtcArray.length > 0
      ? dtcArray.map(dtcCode => {
          return {
            id: dtcCode + 1, // 1-99
            code: parsedData[dtcIx + dtcCode + 1]
              ? parsedData[dtcIx + dtcCode + 1]
              : null
          }
        })
      : []

  // Report Expansion Mask 1
  const canRepExpMask1 =
    canExpansionMask[31] === '1' && parsedData[crm1Ix] !== ''
      ? nHexDigit(hex2bin(parsedData[crm1Ix]), 32).split('').reverse().join('')
      : '00000000000000000000000000000000'

  const retIx = crm1Ix + parseInt(canRepExpMask1[0])
  const pwrmIx = retIx + parseInt(canRepExpMask1[1])
  // bit 2 reserved
  const egsIx = pwrmIx + parseInt(canRepExpMask1[3])

  // E-GENSET Report Mask
  const egsReportMask =
    canRepExpMask1[3] === '1' && parsedData[egsIx] !== ''
      ? nHexDigit(hex2bin(parsedData[egsIx]), 32).split('').reverse().join('')
      : '00000000000000000000000000000000'

  const husIx = egsIx + parseInt(egsReportMask[0])
  const sshIx = husIx + parseInt(egsReportMask[1])
  const simIx = sshIx + parseInt(egsReportMask[2])
  const rrIx = simIx + parseInt(egsReportMask[3])
  const ebatTmpIx = rrIx + parseInt(egsReportMask[4])
  const bmsTmpIx = ebatTmpIx + parseInt(egsReportMask[5])
  const ebatVIx = bmsTmpIx + parseInt(egsReportMask[6])
  const minCvIx = ebatVIx + parseInt(egsReportMask[7])
  const maxCvIx = minCvIx + parseInt(egsReportMask[8])
  const maxCtIx = maxCvIx + parseInt(egsReportMask[9])
  const minCtIx = maxCtIx + parseInt(egsReportMask[10])
  const mbpwIx = minCtIx + parseInt(egsReportMask[11])
  const cecuErrIx = mbpwIx + parseInt(egsReportMask[12])
  const cchIx = cecuErrIx + parseInt(egsReportMask[13])
  const iacl1Ix = cchIx + parseInt(egsReportMask[14])
  const iacl2Ix = iacl1Ix + parseInt(egsReportMask[15])
  const iacl3Ix = iacl2Ix + parseInt(egsReportMask[16])
  const iatIx = iacl3Ix + parseInt(egsReportMask[17])
  const iotIx = iatIx + parseInt(egsReportMask[18])
  const iavl1Ix = iotIx + parseInt(egsReportMask[19])
  const iavl2Ix = iavl1Ix + parseInt(egsReportMask[20])
  const iavl3Ix = iavl2Ix + parseInt(egsReportMask[21])
  const isIx = iavl3Ix + parseInt(egsReportMask[22])
  const sdrIx = isIx + parseInt(egsReportMask[23])
  const cutIx = sdrIx + parseInt(egsReportMask[24])
  const citIx = cutIx + parseInt(egsReportMask[25])

  const oltmIx = citIx + parseInt(canRepExpMask1[4])
  const ollvIx = oltmIx + parseInt(canRepExpMask1[5])
  const ax5Ix = ollvIx + parseInt(canRepExpMask1[6])
  const ax6Ix = ax5Ix + parseInt(canRepExpMask1[7])
  const ax7Ix = ax6Ix + parseInt(canRepExpMask1[8])
  const grnIx = ax7Ix + parseInt(canRepExpMask1[9])
  const dpflvIx = grnIx + parseInt(canRepExpMask1[10])
  const vintrIx = dpflvIx + parseInt(canRepExpMask1[11])
  const exp2Ix = vintrIx + parseInt(canRepExpMask1[12])
  const flidIx = exp2Ix + parseInt(canRepExpMask1[13])
  const vgrwIx = flidIx + parseInt(canRepExpMask1[14])
  const tireCount =
    canRepExpMask1[15] === '1' && parsedData[vgrwIx + 1]
      ? parseInt(parsedData[vgrwIx + 1], 10)
      : 0
  const tprIx = vgrwIx + (canRepExpMask1[15] === '1' ? 1 + tireCount * 4 : 0)
  const rtsIx = tprIx + parseInt(canRepExpMask1[16])
  const tfrrIx = rtsIx + parseInt(canRepExpMask1[17])
  const tgrsIx = tfrrIx + parseInt(canRepExpMask1[18])
  const dtcsIx = tgrsIx + parseInt(canRepExpMask1[19])

  const tireNumber =
    canRepExpMask1[15] === '1' && parsedData[tprIx]
      ? parseInt(parsedData[tprIx], 10)
      : null
  const tires = tireNumber
    ? Array.from({ length: tireNumber }, (_, i) => i)
    : []
  const tiresData =
    tires.length > 0
      ? tires.map(tire => {
          return {
            id: tire + 1,
            positionOfAnAxle: parsedData[tprIx + (4 * tire + 1)]
              ? parseInt(parsedData[tprIx + (4 * tire + 1)], 10)
              : null,
            pressure: parsedData[tprIx + (4 * tire + 2)]
              ? parseInt(parsedData[tprIx + (4 * tire + 2)], 10)
              : null,
            temperature: parsedData[tprIx + (4 * tire + 3)]
              ? parseInt(parsedData[tprIx + (4 * tire + 3)], 10)
              : null,
            status: parsedData[tprIx + (4 * tire + 4)]
              ? parseInt(parsedData[tprIx + (4 * tire + 4)], 10)
              : null
          }
        })
      : []

  const repExpMask1 =
    canExpansionMask[31] === '1'
      ? {
          raw: parsedData[crm1Ix] ? parsedData[crm1Ix] : null,
          bin: canRepExpMask1,
          retarderUsage:
            canRepExpMask1[0] === '1' && parsedData[retIx]
              ? parseInt(parsedData[retIx], 10)
              : null, // percentage
          powerMode:
            canRepExpMask1[1] === '1' && parsedData[pwrmIx]
              ? parseInt(parsedData[pwrmIx], 10)
              : null,
          // generatorVoltage: parsedData[genIx] ? parseInt(parsedData[genIx], 10) : null,
          oilTemperature:
            canRepExpMask1[4] === '1' && parsedData[oltmIx]
              ? parseInt(parsedData[oltmIx], 10)
              : null,
          oilLevel:
            canRepExpMask1[5] === '1' && parsedData[ollvIx]
              ? parseInt(parsedData[ollvIx], 10)
              : null,
          axleWeight5:
            canRepExpMask1[6] === '1' && parsedData[ax5Ix]
              ? parseInt(parsedData[ax5Ix], 10)
              : null,
          axleWeight6:
            canRepExpMask1[7] === '1' && parsedData[ax6Ix]
              ? parseInt(parsedData[ax6Ix], 10)
              : null,
          axleWeight7:
            canRepExpMask1[8] === '1' && parsedData[ax7Ix]
              ? parseInt(parsedData[ax7Ix], 10)
              : null,
          currentGearNumber:
            canRepExpMask1[9] === '1' && parsedData[grnIx]
              ? parseInt(parsedData[grnIx], 10)
              : null,
          dpfSootLevel:
            canRepExpMask1[10] === '1' && parsedData[dpflvIx]
              ? parseCanData(parsedData[dpflvIx], 'dpfSootLevel')
              : null,
          dpgSootLevelUnit:
            canRepExpMask1[10] === '1' && parsedData[dpflvIx]
              ? parseCanData(parsedData[dpflvIx], 'dpgSootLevelUnit')
              : null,
          vinOfTrailer:
            canRepExpMask1[11] === '1' && parsedData[vintrIx]
              ? parsedData[vintrIx]
              : null,
          expansionInformation2:
            canRepExpMask1[12] === '1' && parsedData[exp2Ix]
              ? { brakeLiningsWornOffIndicator: parsedData[exp2Ix][7] === '1' }
              : null,
          vehicleGrossWeight:
            canRepExpMask1[14] === '1' && parsedData[vgrwIx]
              ? parseInt(parsedData[vgrwIx], 10)
              : null,
          tiresNumber:
            canRepExpMask1[15] === '1' && parsedData[tprIx]
              ? parseInt(parsedData[tprIx], 10)
              : null,
          tiresData,
          remaininTimeToMaintenanceService:
            canRepExpMask1[16] === '1' && parsedData[rtsIx]
              ? parseInt(parsedData[rtsIx], 10)
              : null, // days
          totalFuelReadFromVehicleComputer:
            canRepExpMask1[17] === '1' && parsedData[tfrrIx]
              ? parseFloat(parsedData[tfrrIx])
              : null, // liters
          totalGaseousFuelUsage:
            canRepExpMask1[18] === '1' && parsedData[tgrsIx]
              ? parseFloat(parsedData[tgrsIx])
              : null, // kg
          dtcStatus:
            canRepExpMask1[19] === '1' && parsedData[dtcsIx]
              ? parseCanData(parsedData[dtcsIx], 'dtcStatus')
              : null,
          eGensetReport:
            canRepExpMask1[3] === '1'
              ? {
                  raw: parsedData[egsIx] ? parsedData[egsIx] : null,
                  binEgsReportMask: egsReportMask,
                  hoursUntilService:
                    egsReportMask[0] === '1' &&
                    parsedData[husIx] &&
                    parsedData[husIx] !== '65535'
                      ? parseInt(parsedData[husIx], 10)
                      : null,
                  systemStatusHealth:
                    egsReportMask[1] === '1' &&
                    parsedData[sshIx] &&
                    parsedData[sshIx] !== 'FFFF'
                      ? parseInt(parsedData[sshIx], 16)
                      : null,
                  statusInverterMode:
                    egsReportMask[2] === '1' &&
                    parsedData[simIx] &&
                    parsedData[simIx] !== '255'
                      ? parseInt(parsedData[simIx], 10)
                      : null,
                  remainingRuntime:
                    egsReportMask[3] === '1' &&
                    parsedData[rrIx] &&
                    parsedData[rrIx] !== '255'
                      ? parseInt(parsedData[rrIx], 10)
                      : null,
                  batteryTemperature:
                    egsReportMask[4] === '1' && parsedData[ebatTmpIx]
                      ? parseInt(parsedData[ebatTmpIx], 10)
                      : null,
                  bmsBoardTemperature:
                    egsReportMask[5] === '1' && parsedData[bmsTmpIx]
                      ? parseInt(parsedData[bmsTmpIx], 10)
                      : null,
                  batteryVoltage:
                    egsReportMask[6] === '1' && parsedData[ebatVIx]
                      ? parseFloat(parsedData[ebatVIx])
                      : null,
                  minimumCellVoltage:
                    egsReportMask[7] === '1' && parsedData[minCvIx]
                      ? parseFloat(parsedData[minCvIx])
                      : null,
                  maximumCellVoltage:
                    egsReportMask[8] === '1' && parsedData[maxCvIx]
                      ? parseFloat(parsedData[maxCvIx])
                      : null,
                  maximumCellTemperature:
                    egsReportMask[9] === '1' && parsedData[maxCtIx]
                      ? parseInt(parsedData[maxCtIx], 10)
                      : null,
                  minimumCellTemperature:
                    egsReportMask[10] === '1' && parsedData[minCtIx]
                      ? parseInt(parsedData[minCtIx], 10)
                      : null,
                  moduleBatteryPrewarning:
                    egsReportMask[11] === '1' && parsedData[mbpwIx]
                      ? parseInt(parsedData[mbpwIx], 10)
                      : null,
                  cecuError:
                    egsReportMask[12] === '1' && parsedData[cecuErrIx]
                      ? parseInt(parsedData[cecuErrIx], 10)
                      : null,
                  cumulativeChargingHours:
                    egsReportMask[13] === '1' && parsedData[cchIx]
                      ? parseFloat(parsedData[cchIx])
                      : null,
                  inverterAcCurrentL1:
                    egsReportMask[14] === '1' && parsedData[iacl1Ix]
                      ? parseFloat(parsedData[iacl1Ix])
                      : null,
                  inverterAcCurrentL2:
                    egsReportMask[15] === '1' && parsedData[iacl2Ix]
                      ? parseFloat(parsedData[iacl2Ix])
                      : null,
                  inverterAcCurrentL3:
                    egsReportMask[16] === '1' && parsedData[iacl3Ix]
                      ? parseFloat(parsedData[iacl3Ix])
                      : null,
                  inverterAmbientTemperature:
                    egsReportMask[17] === '1' && parsedData[iatIx]
                      ? parseInt(parsedData[iatIx], 10)
                      : null,
                  inverterObcTemperature:
                    egsReportMask[18] === '1' && parsedData[iotIx]
                      ? parseInt(parsedData[iotIx], 10)
                      : null,
                  inverterAcVoltageL1:
                    egsReportMask[19] === '1' && parsedData[iavl1Ix]
                      ? parseFloat(parsedData[iavl1Ix])
                      : null,
                  inverterAcVoltageL2:
                    egsReportMask[20] === '1' && parsedData[iavl2Ix]
                      ? parseFloat(parsedData[iavl2Ix])
                      : null,
                  inverterAcVoltageL3:
                    egsReportMask[21] === '1' && parsedData[iavl3Ix]
                      ? parseFloat(parsedData[iavl3Ix])
                      : null,
                  inverterState:
                    egsReportMask[22] === '1' && parsedData[isIx]
                      ? parseInt(parsedData[isIx], 10)
                      : null,
                  shutDownReason:
                    egsReportMask[23] === '1' && parsedData[sdrIx]
                      ? parseInt(parsedData[sdrIx], 10)
                      : null,
                  cumulativeUsageTime:
                    egsReportMask[24] === '1' && parsedData[cutIx]
                      ? parseFloat(parsedData[cutIx])
                      : null,
                  cumulativeIdleTime:
                    egsReportMask[25] === '1' && parsedData[citIx]
                      ? parseFloat(parsedData[citIx])
                      : null
                }
              : null
        }
      : null

  // Electric Report Mask
  if (isGV350CEU) {
    elIx = dtcsIx + parseInt(canAppendMask[3])
  }
  const evReportMask =
    canAppendMask[3] === '1' && parsedData[elIx] !== ''
      ? nHexDigit(hex2bin(parsedData[elIx]), 32).split('').reverse().join('')
      : '00000000000000000000000000000000'

  const batIVIx = elIx + parseInt(evReportMask[0])
  const batCCCx = batIVIx + parseInt(evReportMask[1])
  const totERIx = batCCCx + parseInt(evReportMask[2])
  const batCLIx = totERIx + parseInt(evReportMask[6])
  const batCSIx = batCLIx + parseInt(evReportMask[7])
  const batTempIx = batCSIx + parseInt(evReportMask[8])
  const batCCIx = batTempIx + parseInt(evReportMask[9])
  const batIPIx = batCCIx + parseInt(evReportMask[10])
  const batSOHx = batIPIx + parseInt(evReportMask[11])
  const totEIx = batSOHx + parseInt(evReportMask[12])
  const totEIWIx = totEIx + parseInt(evReportMask[13])
  const totECIx = totEIWIx + parseInt(evReportMask[14])
  const csOIx = totECIx + parseInt(evReportMask[16])

  const evReport =
    canAppendMask[3] === '1' && parsedData[elIx] !== '' && isGV350CEU
      ? {
          raw: parsedData[elIx] ? parsedData[elIx] : null,
          binEvReportMask: evReportMask,
          batteryInstantaneousVoltage:
            evReportMask[0] === '1' && parsedData[batIVIx]
              ? parseFloat(parsedData[batIVIx])
              : null,
          batteryChargingCyclesCount:
            evReportMask[1] === '1' && parsedData[batCCCx]
              ? parseInt(parsedData[batCCCx], 10)
              : null,
          totalEnergyRecuperated:
            evReportMask[2] === '1' && parsedData[totERIx]
              ? parseFloat(parsedData[totERIx])
              : null,
          batteryChargeLevel:
            evReportMask[6] === '1' && parsedData[batCLIx]
              ? parseFloat(parsedData[batCLIx])
              : null,
          chargingState:
            evReportMask[7] === '1' && parsedData[batCSIx]
              ? parseInt(parsedData[batCSIx], 10)
              : null,
          baterryTemperature:
            evReportMask[8] === '1' && parsedData[batTempIx]
              ? parseFloat(parsedData[batTempIx])
              : null,
          batteryChargingCurrent:
            evReportMask[9] === '1' && parsedData[batCCIx]
              ? parseFloat(parsedData[batCCIx])
              : null,
          batteryInstantaneousPower:
            evReportMask[10] === '1' && parsedData[batIPIx]
              ? parseFloat(parsedData[batIPIx])
              : null,
          batteryStateOfHealth:
            evReportMask[11] === '1' && parsedData[batSOHx]
              ? parseInt(parsedData[batSOHx], 10)
              : null,
          totalEnergyUsed:
            evReportMask[12] === '1' && parsedData[totEIx]
              ? parseFloat(parsedData[totEIx])
              : null,
          totalEnergyUsedWhenIdling:
            evReportMask[13] === '1' && parsedData[totEIWIx]
              ? parseFloat(parsedData[totEIWIx])
              : null,
          totalEnergyCharged:
            evReportMask[14] === '1' && parsedData[totECIx]
              ? parseFloat(parsedData[totECIx])
              : null,
          chargeStateOptimization:
            evReportMask[16] === '1' && parsedData[csOIx]
              ? parseInt(parsedData[csOIx], 10)
              : null
        }
      : null

  // Logic for CAN data
  let evFieldsCount = 0
  if (isGV350CEU && canAppendMask[3] === '1' && parsedData[elIx] !== '') {
    for (let i = 0; i < 32; i++) {
      if (evReportMask[i] === '1') evFieldsCount++
    }
  }

  let gnnsIx = -1
  if (isGV350CEU) {
    const startIx = crm1Ix + 1
    for (let i = startIx; i < parsedData.length - 6; i++) {
      const d = parsedData[i + 6]
      if (d && d.length === 14 && /^\d{14}$/.test(d)) {
        if (
          !isNaN(parseFloat(parsedData[i + 1])) &&
          !isNaN(parseFloat(parsedData[i + 4]))
        ) {
          gnnsIx = i
          break
        }
      }
    }
  }

  if (gnnsIx === -1) {
    gnnsIx = isGV350CEU
      ? elIx + parseInt(canAppendMask[3]) + evFieldsCount + 2
      : // Después de la expansión vienen 2 campos Reserved; el bloque GNSS o, si
        // no viene, el bloque GSM empieza en el campo siguiente
        crm1Ix + 3
  }

  const gsmIx = canAppendMask[1] === '1' ? gnnsIx + 7 : gnnsIx

  let moreIx
  let gnnsData = null
  let gsmData = null
  if (type === 'GTCAN') {
    moreIx = canAppendMask[0] === '1' ? gsmIx + 4 : gsmIx
    gnnsData =
      canAppendMask[1] === '1'
        ? {
            hdop: parsedData[gnnsIx] ? parseFloat(parsedData[gnnsIx]) : null,
            speed: parsedData[gnnsIx + 1]
              ? parseFloat(parsedData[gnnsIx + 1])
              : null,
            azimuth: parsedData[gnnsIx + 2]
              ? parseFloat(parsedData[gnnsIx + 2])
              : null,
            altitude: parsedData[gnnsIx + 3]
              ? parseFloat(parsedData[gnnsIx + 3])
              : null,
            loc: {
              type: 'Point',
              coordinates: [
                parseFloat(parsedData[gnnsIx + 4]),
                parseFloat(parsedData[gnnsIx + 5])
              ]
            },
            gpsStatus: checkGps(
              parseFloat(parsedData[gnnsIx + 4]),
              parseFloat(parsedData[gnnsIx + 5])
            ),
            datetime: parsedData[gnnsIx + 6]
              ? parseDate(parsedData[gnnsIx + 6])
              : null
          }
        : null

    gsmData =
      canAppendMask[0] === '1'
        ? {
            mcc:
              parsedData[gsmIx] !== ''
                ? latamMcc[parseInt(parsedData[gsmIx], 10)]
                : null,
            mnc:
              parsedData[gsmIx + 1] !== ''
                ? getMNC(parsedData[gsmIx], parsedData[gsmIx + 1])
                : null,
            lac:
              parsedData[gsmIx + 2] !== ''
                ? parseInt(parsedData[gsmIx + 2], 16)
                : null,
            cid:
              parsedData[gsmIx + 3] !== ''
                ? parseInt(parsedData[gsmIx + 3], 16)
                : null
          }
        : null
  } else {
    moreIx = crm1Ix + 1
  }

  // Reversed so that index N is bit N (bit 0 = LSB)
  const inicatorsBin =
    canAppendMask[14] === '1' && parsedData[indIx] !== ''
      ? nHexDigit(hex2bin(parsedData[indIx]), 16).split('').reverse().join('')
      : null
  const lights =
    canAppendMask[13] === '1' && parsedData[ligIx] !== ''
      ? nHexDigit(hex2bin(parsedData[ligIx]), 8).split('').reverse().join('')
      : null
  const doors =
    canAppendMask[12] === '1' && parsedData[doorIx] !== ''
      ? nHexDigit(hex2bin(parsedData[doorIx]), 8).split('').reverse().join('')
      : null
  // null only when the field is missing: "0000" means every indicator is off
  const expansionBin = parsedData[expbIx]
    ? nHexDigit(hex2bin(parsedData[expbIx]), 16).split('').reverse().join('')
    : null
  const tachographExpBin =
    canAppendMask[30] === '1' && parsedData[tieIx] !== ''
      ? nHexDigit(hex2bin(parsedData[tieIx]), 16).split('').reverse().join('')
      : null

  return [
    moreIx,
    gnnsData,
    gsmData,
    {
      comunicationOk: parsedData[ix] ? parsedData[ix] === '1' : null,
      canAppendMask: {
        hex: parsedData[ix + 1] !== '' ? parsedData[ix + 1] : null,
        bin: canAppendMask,
        vin: canAppendMask[31] === '1',
        ignitionKey: canAppendMask[30] === '1',
        totalDistance: canAppendMask[29] === '1',
        totalFuelUsed: canAppendMask[28] === '1',
        speed: canAppendMask[27] === '1',
        rpm: canAppendMask[26] === '1',
        engineCoolantTemp: canAppendMask[25] === '1',
        fuelConsumption: canAppendMask[24] === '1',
        fuelLevel: canAppendMask[23] === '1',
        range: canAppendMask[22] === '1',
        acceleratorPressure: canAppendMask[21] === '1',
        engineHours: canAppendMask[20] === '1',
        drivingTime: canAppendMask[19] === '1',
        idleTime: canAppendMask[18] === '1',
        idleFuelUsed: canAppendMask[17] === '1',
        axleWeight2: canAppendMask[16] === '1',
        tachograph: canAppendMask[15] === '1',
        indicators: canAppendMask[14] === '1',
        lights: canAppendMask[13] === '1',
        doors: canAppendMask[12] === '1',
        overSpeedTime: canAppendMask[11] === '1',
        overSpeedEngineTime: canAppendMask[10] === '1',
        totalDistanceImpulses: canAppendMask[9] === '1',
        canExpanded: canAppendMask[2] === '1',
        gnssInformation: canAppendMask[1] === '1',
        gsmInformation: canAppendMask[0] === '1'
      },
      vin:
        canAppendMask[31] === '1' && parsedData[vinIx]
          ? parsedData[vinIx]
          : null,
      ignitionKey:
        canAppendMask[30] === '1' && parsedData[ignIx]
          ? parseCanData(parsedData[ignIx], 'ignitionKey')
          : null,
      totalDistance:
        canAppendMask[29] === '1' && parsedData[disIx]
          ? parseCanData(parsedData[disIx], 'totalDistance')
          : null,
      totalDistanceUnit:
        canAppendMask[29] === '1' && parsedData[disIx]
          ? parsedData[disIx].slice(0, 1) === 'H'
            ? 'km'
            : 'I'
          : null,
      fuelUsed:
        canAppendMask[28] === '1' && parsedData[fuelIx]
          ? parseFloat(parsedData[fuelIx])
          : null,
      speed:
        canAppendMask[27] === '1' && parsedData[spdIx]
          ? parseFloat(parsedData[spdIx])
          : null,
      rpm:
        canAppendMask[26] === '1' && parsedData[rpmIx]
          ? parseInt(parsedData[rpmIx], 10)
          : null,
      engineCoolantTemp:
        canAppendMask[25] === '1' && parsedData[engcIx]
          ? parseInt(parsedData[engcIx], 10)
          : null,
      fuelConsumption:
        canAppendMask[24] === '1' && parsedData[fuelcIx]
          ? parseCanData(parsedData[fuelcIx], 'fuelConsumption')
          : null,
      fuelConsumptionUnit:
        canAppendMask[24] === '1' && parsedData[fuelcIx]
          ? parseCanData(parsedData[fuelcIx], 'fuelConsumptionUnit')
          : null,
      fuelLevel:
        canAppendMask[23] === '1' && parsedData[fuellIx]
          ? parseFloat(parsedData[fuellIx].slice(1))
          : null,
      fuelLevelUnit:
        canAppendMask[23] === '1' && parsedData[fuellIx]
          ? parsedData[fuellIx].slice(0, 1) === 'P'
            ? '%'
            : 'L'
          : null,
      range:
        canAppendMask[22] === '1' && parsedData[rngIx]
          ? parseCanData(parsedData[rngIx], 'range')
          : null,
      acceleratorPressure:
        canAppendMask[21] === '1' && parsedData[accIx]
          ? parseFloat(parsedData[accIx])
          : null,
      engineHours:
        canAppendMask[20] === '1' && parsedData[enghIx]
          ? parseFloat(parsedData[enghIx])
          : null,
      drivingTime:
        canAppendMask[19] === '1' && parsedData[drvIx]
          ? parseFloat(parsedData[drvIx])
          : null,
      idleTime:
        canAppendMask[18] === '1' && parsedData[idltIx]
          ? parseFloat(parsedData[idltIx])
          : null,
      idleFuelUsed:
        canAppendMask[17] === '1' && parsedData[idlfIx]
          ? parseFloat(parsedData[idlfIx])
          : null,
      axleWeight2:
        canAppendMask[16] === '1' && parsedData[axlwIx]
          ? parseFloat(parsedData[axlwIx])
          : null,
      tachograph:
        canAppendMask[15] === '1' && parsedData[tacIx]
          ? getCanTachograph(parsedData[tacIx])
          : null,
      indicators:
        canAppendMask[14] === '1' && inicatorsBin
          ? {
              raw: inicatorsBin ? parsedData[indIx] : null,
              lowFuel: inicatorsBin ? inicatorsBin[0] === '1' : null,
              driverSeatbelt: inicatorsBin ? inicatorsBin[1] === '1' : null,
              airConditioning: inicatorsBin ? inicatorsBin[2] === '1' : null,
              cruiseControl: inicatorsBin ? inicatorsBin[3] === '1' : null,
              brakePedal: inicatorsBin ? inicatorsBin[4] === '1' : null,
              clutchPedal: inicatorsBin ? inicatorsBin[5] === '1' : null,
              handbrake: inicatorsBin ? inicatorsBin[6] === '1' : null,
              centralLock: inicatorsBin ? inicatorsBin[7] === '1' : null,
              reverseGear: inicatorsBin ? inicatorsBin[8] === '1' : null,
              runningLights: inicatorsBin ? inicatorsBin[9] === '1' : null,
              lowBeams: inicatorsBin ? inicatorsBin[10] === '1' : null,
              highBeams: inicatorsBin ? inicatorsBin[11] === '1' : null,
              rearFogLights: inicatorsBin ? inicatorsBin[12] === '1' : null,
              frontFogLights: inicatorsBin ? inicatorsBin[13] === '1' : null,
              doors: inicatorsBin ? inicatorsBin[14] === '1' : null,
              trunk: inicatorsBin ? inicatorsBin[15] === '1' : null
            }
          : null,
      lights:
        canAppendMask[13] === '1' && lights
          ? {
              raw: lights ? parsedData[ligIx] : null,
              running: lights ? lights[0] === '1' : null,
              lowBeams: lights ? lights[1] === '1' : null,
              highBeams: lights ? lights[2] === '1' : null,
              frontFog: lights ? lights[3] === '1' : null,
              rearFog: lights ? lights[4] === '1' : null,
              hazard: lights ? lights[5] === '1' : null
            }
          : null,
      doors:
        canAppendMask[12] === '1' && doors
          ? {
              raw: doors ? parsedData[doorIx] : null,
              driver: doors ? doors[0] === '1' : null,
              passenger: doors ? doors[1] === '1' : null,
              rearLeft: doors ? doors[2] === '1' : null,
              rearRight: doors ? doors[3] === '1' : null,
              trunk: doors ? doors[4] === '1' : null,
              hood: doors ? doors[5] === '1' : null
            }
          : null,
      overSpeedTime:
        canAppendMask[11] === '1' && parsedData[osptIx]
          ? parseFloat(parsedData[osptIx])
          : null,
      overSpeedEngineTime:
        canAppendMask[10] === '1' && parsedData[ospeIx]
          ? parseFloat(parsedData[ospeIx])
          : null,
      engineColdStartsCount:
        canAppendMask[8] === '1' && parsedData[ecscdIx]
          ? parseInt(parsedData[ecscdIx])
          : null,
      engineAllStartsCount:
        canAppendMask[7] === '1' && parsedData[eascIx]
          ? parseInt(parsedData[eascIx])
          : null,
      engineStartsByIgnitionCount:
        canAppendMask[6] === '1' && parsedData[esicIx]
          ? parseInt(parsedData[esicIx])
          : null,
      totalEngineColdRunningTime:
        canAppendMask[5] === '1' && parsedData[tecrIx]
          ? parseFloat(parsedData[tecrIx])
          : null,
      handbrakeApplicationsDuringRideCount:
        canAppendMask[4] === '1' && parsedData[hbraIx]
          ? parseInt(parsedData[hbraIx])
          : null,
      canExpanded: {
        canReportExpansionMask: repExpMask,
        adBlueLevel:
          repExpMask && repExpMask.adBlueLevel && parsedData[adbIx]
            ? parseCanData(parsedData[adbIx], 'adBlueLevel')
            : null,
        adBlueLevelUnit:
          repExpMask && repExpMask.adBlueLevel && parsedData[adbIx]
            ? parsedData[adbIx].slice(0, 1) === 'P'
              ? '%'
              : 'L'
            : null,
        axleWeight1:
          repExpMask && repExpMask.axleWeight1 && parsedData[ax1Ix]
            ? parseInt(parsedData[ax1Ix])
            : null,
        axleWeight3:
          repExpMask && repExpMask.axleWeight3 && parsedData[ax3Ix]
            ? parseInt(parsedData[ax3Ix])
            : null,
        axleWeight4:
          repExpMask && repExpMask.axleWeight4 && parsedData[ax4Ix]
            ? parseInt(parsedData[ax4Ix])
            : null,
        tachographOverspeedSignal:
          repExpMask &&
          repExpMask.tachographOverspeedSignal &&
          parsedData[tosIx]
            ? parsedData[tosIx] === '1'
            : null,
        tachographVehicleMotionSignal:
          repExpMask &&
          repExpMask.tachographVehicleMotionSignal &&
          parsedData[tvmIx]
            ? parsedData[tvmIx] === '1'
            : null,
        tachographDrivingDirection:
          repExpMask &&
          repExpMask.tachographDrivingDirection &&
          parsedData[tddIx]
            ? parseCanData(parsedData[tddIx], 'tachographDrivingDirection')
            : null,
        analogInputValue:
          repExpMask && repExpMask.analogInputValue && parsedData[aivIx]
            ? parseFloat(parsedData[aivIx]) // mV
            : null,
        engineBrakingFactor:
          repExpMask && repExpMask.engineBrakingFactor && parsedData[ebrIx]
            ? parseInt(parsedData[ebrIx])
            : null,
        pedalBrakingFactor:
          repExpMask && repExpMask.pedalBrakingFactor && parsedData[pbrIx]
            ? parseInt(parsedData[pbrIx])
            : null,
        totalAcceleratorKickDown:
          repExpMask && repExpMask.totalAcceleratorKickDown && parsedData[ackIx]
            ? parseInt(parsedData[ackIx])
            : null,
        totalEffectiveEngineSpeedTime:
          repExpMask &&
          repExpMask.totalEffectiveEngineSpeedTime &&
          parsedData[eesIx]
            ? parseFloat(parsedData[eesIx])
            : null,
        totalCruiseControlTime:
          repExpMask && repExpMask.totalCruiseControlTime && parsedData[crcIx]
            ? parseFloat(parsedData[crcIx])
            : null,
        totalAcceleratorKickDownTime:
          repExpMask &&
          repExpMask.totalAcceleratorKickDownTime &&
          parsedData[acktIx]
            ? parseFloat(parsedData[acktIx])
            : null,
        totalBrakeApplications:
          repExpMask && repExpMask.totalBrakeApplications && parsedData[braIx]
            ? parseInt(parsedData[braIx])
            : null,
        tachographDriver1Card:
          repExpMask && repExpMask.tachographDriver1Card && parsedData[tdc1Ix]
            ? parsedData[tdc1Ix]
            : null,
        tachographDriver2Card:
          repExpMask && repExpMask.tachographDriver2Card && parsedData[tdc2Ix]
            ? parsedData[tdc2Ix]
            : null,
        tachographDriver1Name:
          repExpMask && repExpMask.tachographDriver1Name && parsedData[tdn1Ix]
            ? parsedData[tdn1Ix]
            : null,
        tachographDriver2Name:
          repExpMask && repExpMask.tachographDriver2Name && parsedData[tdn2Ix]
            ? parsedData[tdn2Ix]
            : null,
        registrationNumber:
          repExpMask && repExpMask.registrationNumber && parsedData[regIx]
            ? parsedData[regIx]
            : null,
        expansionInformation:
          repExpMask && repExpMask.expansionInformation && expansionBin
            ? {
                raw: parsedData[expbIx] ? parsedData[expbIx] : null,
                webasto: expansionBin[0] === '1',
                brakeFluidLowIndicator: expansionBin[1] === '1',
                coolantLevelLowIndicator: expansionBin[2] === '1',
                batteryIndicator: expansionBin[3] === '1',
                brakeSystemFailureIndicator: expansionBin[4] === '1',
                oilPressureIndicator: expansionBin[5] === '1',
                engineHotIndicator: expansionBin[6] === '1',
                ABSFailureIndicator: expansionBin[7] === '1',
                checkEngineIndicator: expansionBin[9] === '1',
                airbagsIndicator: expansionBin[10] === '1',
                serviceCallIndicator: expansionBin[11] === '1',
                oilLevelLowIndicator: expansionBin[12] === '1'
              }
            : null,
        rapidBrakings:
          repExpMask && repExpMask.rapidBrakings && parsedData[rbrIx]
            ? parseInt(parsedData[rbrIx])
            : null,
        rapidAccelerations:
          repExpMask && repExpMask.rapidAccelerations && parsedData[racIx]
            ? parseInt(parsedData[racIx])
            : null,
        engineTorque:
          repExpMask && repExpMask.engineTorque && parsedData[etqIx]
            ? parseFloat(parsedData[etqIx])
            : null,
        serviceDistance:
          repExpMask && repExpMask.serviceDistance && parsedData[sdIx]
            ? parseFloat(parsedData[sdIx])
            : null,
        ambientTemperature:
          repExpMask && repExpMask.ambientTemperature && parsedData[atIx]
            ? parseFloat(parsedData[atIx])
            : null,
        dtcCodes:
          repExpMask && repExpMask.dtcCodes && parsedData[dtcIx]
            ? dtcCodes
            : null,
        gaseousFuelLevel:
          repExpMask && repExpMask.gaseousFuelLevel && parsedData[gflIx]
            ? parseInt(parsedData[gflIx])
            : null,
        tachographInfoExpansion:
          repExpMask && repExpMask.tachographInfoExpansion
            ? {
                raw: parsedData[tieIx],
                tachographExpBin,
                outOfScope:
                  tachographExpBin.substring(0, 2) === '00'
                    ? 'normal operation'
                    : tachographExpBin.substring(15, 2) === '01'
                      ? 'out of scope'
                      : 'invalid data',
                driverWorkingState1:
                  dWorkingStatesExpansion[
                    parseInt(tachographExpBin.substring(2, 5), 2)
                  ],
                driverWorkingState2:
                  dWorkingStatesExpansion[
                    parseInt(tachographExpBin.substring(5, 8), 2)
                  ],
                insertedDriverCard1:
                  tachographExpBin.substring(10, 12) === '00'
                    ? 'no driver card'
                    : tachographExpBin.substring(11, 13) === '01'
                      ? 'driver card inserted'
                      : 'invalid data',
                insertedDriverCard2:
                  tachographExpBin.substring(18, 20) === '00'
                    ? 'no driver card'
                    : tachographExpBin.substring(13, 15) === '01'
                      ? 'driver card inserted'
                      : 'invalid data',
                drivingTimeState1:
                  dTimeStates[parseInt(tachographExpBin.substring(12, 16), 2)],
                drivingTimeState2:
                  dTimeStates[parseInt(tachographExpBin.substring(20, 24), 2)],
                vehicleMotion:
                  tachographExpBin.substring(26, 28) === '00'
                    ? 'not detected'
                    : tachographExpBin.substring(24, 26) === '01'
                      ? 'detected'
                      : 'invalid data',
                drivingDirection:
                  tachographExpBin.substring(28, 30) === '000'
                    ? 'forward'
                    : tachographExpBin.substring(26, 29) === '001'
                      ? 'backward'
                      : tachographExpBin.substring(26, 29) === '010'
                        ? 'left'
                        : tachographExpBin.substring(26, 29) === '011'
                          ? 'right'
                          : 'invalid data',
                overspeed:
                  tachographExpBin.substring(30, 32) === '00'
                    ? 'not detected'
                    : tachographExpBin.substring(29, 31) === '01'
                      ? 'detected'
                      : 'invalid data'
              }
            : null,
        canReportExpansionMask1:
          repExpMask && repExpMask.canReportExpansionMask1 && parsedData[crm1Ix]
            ? repExpMask1
            : null
      },
      electricVehicles: evReport
        ? {
            raw: evReport.raw,
            binevReportMask: evReport.binevReportMask,
            chargeStateOptimization: evReport.chargeStateOptimization,
            totalEnergyCharged: evReport.totalEnergyCharged
              ? parseFloat(evReport.totalEnergyCharged)
              : null,
            totalEnergyUsedWhenIdling: evReport.totalEnergyUsedWhenIdling
              ? parseFloat(evReport.totalEnergyUsedWhenIdling)
              : null,
            totalEnergyUsed: evReport.totalEnergyUsed
              ? parseFloat(evReport.totalEnergyUsed)
              : null,
            batteryStateOfHealth: evReport.batteryStateOfHealth
              ? parseFloat(evReport.batteryStateOfHealth)
              : null
          }
        : null
    }
  ]
}

/*
  Get Bluetooth data
*/
const getBleData = (parsedData, btIndex) => {
  const btDevices = []
  let cnt = btIndex + 1
  const btNum = parsedData[btIndex] !== '' ? parseInt(parsedData[btIndex]) : 1

  for (let c = 0; c < btNum; c++) {
    if (!['FE', 'FF'].includes(parsedData[cnt])) {
      const appendMask = nHexDigit(hex2bin(parsedData[cnt + 4]), 16)
      const aNameIx = cnt + 4 + parseInt(appendMask[15])
      const aMacIx = aNameIx + parseInt(appendMask[14])
      const aStatIx = aMacIx + parseInt(appendMask[13])
      const aBatIx = aStatIx + parseInt(appendMask[12])
      const aTmpIx = aBatIx + parseInt(appendMask[11])
      const aHumIx = aTmpIx + parseInt(appendMask[10])
      const ioIx = aHumIx + parseInt(appendMask[8])
      const aEvIx =
        appendMask[8] === '1' && appendMask[7] === '1'
          ? ioIx + 3
          : ioIx + parseInt(appendMask[7])
      const pressIx =
        appendMask[7] === '1' && appendMask[6] === '1'
          ? aEvIx + 2
          : aEvIx + parseInt(appendMask[6])
      const timeIx = pressIx + parseInt(appendMask[5])
      const eTmpIx = timeIx + parseInt(appendMask[4])
      const magIx = eTmpIx + parseInt(appendMask[3])
      const aBatpIx =
        appendMask[3] === '1' && appendMask[2] === '1'
          ? magIx + 3
          : magIx + parseInt(appendMask[2])
      const relIx = aBatpIx + parseInt(appendMask[1])

      const bleType = bluetoothAccessories[parsedData[cnt + 1]]
      const bleModel =
        parsedData[cnt + 2] !== ''
          ? (bluetoothModels[parsedData[cnt + 1]] || {})[parsedData[cnt + 2]] ||
            null
          : null
      const rawAppendMask = parsedData[cnt + 4]

      btDevices.push({
        index: parsedData[cnt],
        type: bleType,
        model: bleModel,
        appendMask: rawAppendMask,
        name:
          parsedData[aNameIx] !== '' && appendMask[15] === '1'
            ? parsedData[aNameIx]
            : null,
        mac:
          parsedData[aMacIx] !== '' && appendMask[14] === '1'
            ? parsedData[aMacIx]
            : null,
        status:
          parsedData[aStatIx] !== '' && appendMask[13] === '1'
            ? parseInt(parsedData[aStatIx])
            : null,
        batteryLevel:
          parsedData[aBatIx] !== '' && appendMask[12] === '1'
            ? parseInt(parsedData[aBatIx])
            : null,
        batteryPercentage:
          parsedData[aBatpIx] !== '' && appendMask[2] === '1'
            ? parseFloat(parsedData[aBatpIx])
            : null,
        accessoryData: {
          data:
            parsedData[cnt + 3] !== ''
              ? {
                  raw: parsedData[cnt + 3],
                  temperature: getBleTempInCelciousDegrees(
                    bleModel,
                    parsedData[cnt + 3]
                  ),
                  humidity: getBleHumidityInRH(bleModel, parsedData[cnt + 3]),
                  relayState:
                    bleModel === 'WRL300'
                      ? parseInt(parsedData[cnt + 3]) === 1
                        ? 'Connected'
                        : 'Disconnected'
                      : null,
                  tirePresure: getTirePressureInPSI(parsedData[cnt + 3]),
                  productModel:
                    bleModel === 'ATP100/ATP102'
                      ? parsedData[cnt + 3].substring(6, 7)
                      : null,
                  fwVersion:
                    bleModel === 'ATP100/ATP102'
                      ? parsedData[cnt + 3].substring(7, 8)
                      : null
                }
              : null,
          temperature:
            parsedData[aTmpIx] !== '' && appendMask[11] === '1'
              ? parseInt(parsedData[aTmpIx])
              : null,
          humidity:
            parsedData[aHumIx] !== '' && appendMask[10] === '1'
              ? parseInt(parsedData[aHumIx])
              : null,
          outputStatus:
            parsedData[ioIx] !== '' && appendMask[8] === '1'
              ? parsedData[ioIx]
              : null,
          inputStatus:
            parsedData[ioIx + 1] !== '' && appendMask[8] === '1'
              ? parsedData[ioIx + 1]
              : null,
          analogInputStatus:
            parsedData[ioIx + 2] !== '' && appendMask[8] === '1'
              ? parsedData[ioIx + 2]
              : null,
          event:
            parsedData[aEvIx] !== '' && appendMask[7] === '1'
              ? parseInt(parsedData[aEvIx])
              : null,
          tirePresure:
            parsedData[pressIx] !== '' && appendMask[6] === '1'
              ? parseInt(parsedData[pressIx]) / 6.895
              : null,
          timestamp:
            parsedData[timeIx] !== '' && appendMask[5] === '1'
              ? parseDate(parsedData[timeIx])
              : null,
          enhancedTemperature:
            parsedData[eTmpIx] !== '' && appendMask[4] === '1'
              ? parseFloat(parsedData[eTmpIx])
              : null,
          magDevice: {
            id:
              parsedData[magIx] !== '' && appendMask[3] === '1'
                ? parsedData[magIx]
                : null,
            eventCounter:
              parsedData[magIx + 1] !== '' && appendMask[3] === '1'
                ? parseInt(parsedData[magIx + 1])
                : null,
            magnetState:
              parsedData[magIx + 2] !== '' && appendMask[3] === '1'
                ? parseInt(parsedData[magIx + 2])
                : null
          },
          relay: {
            state:
              parsedData[relIx] !== '' && appendMask[1] === '1'
                ? parseInt(parsedData[relIx])
                : null
          }
        }
      })
      cnt = relIx + 1
    } else {
      const appendMask = nHexDigit(hex2bin(parsedData[cnt + 3]), 8)
      const aMacIx = cnt + 3 + parseInt(appendMask[6])
      const aBatIx = aMacIx + parseInt(appendMask[4])
      const aSigIx = aBatIx + parseInt(appendMask[1])
      const bTypeIx = aSigIx + parseInt(appendMask[0])

      btDevices.push({
        index: parsedData[cnt],
        type: beaconTypes[parsedData[cnt + 1]],
        model:
          parsedData[cnt + 2] !== '' ? beaconModels[parsedData[cnt + 2]] : null,
        appendMask: parsedData[cnt + 3],
        mac:
          parsedData[aMacIx] !== '' && appendMask[6] === '1'
            ? parsedData[aMacIx]
            : null,
        batteryLevel:
          parsedData[aBatIx] !== '' && appendMask[4] === '1'
            ? parseInt(parsedData[aBatIx])
            : null,
        SignalStrength:
          parsedData[aSigIx] !== '' && appendMask[1] === '1'
            ? parseInt(parsedData[aSigIx])
            : null,
        beaconType:
          parsedData[bTypeIx] !== '' && appendMask[0] === '1'
            ? parseInt(parsedData[bTypeIx])
            : null,
        beaconData:
          parsedData[bTypeIx + 1] !== '' && appendMask[0] === '1'
            ? parseInt(parsedData[bTypeIx + 1])
            : null
      })
      cnt = bTypeIx + 1 + parseInt(appendMask[1])
    }
  }
  return btDevices
}

/*
  Gets the alarm type
*/
/*
  Gets the config name (e.g. IDA, FRI) from a GTALC/GTALM/GTALS report.
  The position varies between models (GV75W has one field less than GV310LAU
  before the packet counters), so it looks for the first 3 uppercase letters
  field followed by a numeric one. Starts at index 4 to skip the device name.
*/
const getConfigName = report => {
  if (!report) return undefined
  const fields = report.split(',')
  const isName = x => /^[A-Z]{3}$/.test(x)
  for (let i = 4; i < fields.length - 1; i++) {
    if (isName(fields[i]) && /^\d+$/.test(fields[i + 1])) return fields[i]
  }
  return fields.slice(4).find(isName)
}

/*
  Splits a firmware update code NxT (GTUPD, GTEUD, GTCFU).
  N is the stage (1 confirmation, 2 download, 3 install), x the Update Type
  and T the result within the stage. The code is kept as sent; the message
  is only a description.
*/
const getFotaCode = (raw, texts) => {
  const code = raw !== '' && typeof raw !== 'undefined' ? raw : null
  const valid = code !== null && /^[1-3][0-9][0-9]$/.test(code)
  const base = valid ? (texts[code[0]] || {})[code[2]] : null
  const typeLabel = valid ? texts.updateTypes[code[1]] : null
  return {
    code,
    stage: valid ? parseInt(code[0], 10) : null,
    updateType: valid ? parseInt(code[1], 10) : null,
    result: valid ? parseInt(code[2], 10) : null,
    message: base
      ? typeLabel
        ? `${base} (${typeLabel})`
        : base
      : `${texts.default}${code !== null ? `: código ${code}` : ''}`
  }
}

/*
  Message of GTCML. A resync (AT+GTRTO 22,2) answers only the Sync Status;
  a read (22,0) answers the Car Model ID and Car Name with no Sync Status.
*/
const getCanModelMessage = (texts, modelId, modelName, syncStatus) => {
  if (texts[syncStatus]) return texts[syncStatus]
  if (modelId === '0') return texts.noModel
  if (modelId === '') return texts.default
  if (modelName.trim().toLowerCase() === 'sync') {
    return texts.syncClass.replace('data', modelId)
  }
  return texts.model.replace(
    'data',
    modelName !== '' ? `${modelId} ${modelName}` : modelId
  )
}

const getAlarm = (command, report, extra = false) => {
  const messages = langs.es
  if (
    command === 'GTFRI' ||
    command === 'GTERI' ||
    command === 'GTPNL' ||
    command === 'GTPFL' ||
    command === 'GTSTR' ||
    command === 'GTCTN'
  ) {
    return { type: 'Gps' }
  } else if (command === 'GTCAN') {
    const reportType = parseInt(report, 10)
    return {
      type: 'Gps',
      status: 'CAN_Bus',
      report: reportType
      // message: messages[command].replace('data', reportType)
    }
  } else if (command === 'GTOBD') {
    return { type: 'Gps', status: 'OBDII' }
  } else if (command === 'GTJES') {
    return { type: 'OBDII_Summary', message: messages[command] }
  } else if (command === 'GTOSM') {
    const reportID = report[0]
    const reportType = report[1]
    return {
      type: 'OBDII_Monitor',
      status: reportType === '0' ? 'Inside' : 'Outside',
      message: messages[command][reportID][reportType]
    }
  } else if (command === 'GTOPN') {
    return { type: 'OBDII_Connected', status: true, message: messages[command] }
  } else if (command === 'GTAUR') {
    return {
      id: report[0] !== '' ? parseInt(report[0]) : null,
      type: portNTypes[report[1]],
      status: report[2] === '0',
      message: messages[command]
    }
  } else if (command === 'GTOPF') {
    return {
      type: 'OBDII_Connected',
      status: false,
      message: messages[command]
    }
  } else if (command === 'GTRTL') {
    return { type: 'Gps', status: 'Requested' }
  } else if (command === 'GTGSM') {
    return {
      type: 'GSM_Report',
      message: messages[command]
    }
  } else if (command === 'GTINF') {
    return { type: 'General_Info_Report' }
  } else if (command === 'GTDIS') {
    let reportID = parseInt(report[0], 16)
    const reportType = parseInt(report[1], 16)
    if (extra === true && reportID === 1) {
      reportID = 2
    } else if (
      [
        'gv800w',
        'gv600w',
        'gv300w',
        'gv310lau',
        'gv58lau',
        'gv75cg',
        'gv30cau',
        'gv75w',
        'GMT100'
      ].includes(extra)
    ) {
      reportID += 1
    }
    return {
      type: 'DI',
      number: reportID,
      status: reportType === 1,
      message: messages[command][report[1]].replace('id', reportID)
    }
  } else if (command === 'GTNMR') {
    const reportType = report[1]
    return {
      type: 'Movement',
      status: reportType === '1',
      message: messages[command][reportType]
    }
  } else if (command === 'GTTOW') {
    return { type: 'Towing', message: messages[command] }
  } else if (command === 'GTSOS') {
    return { type: 'SOS_Button', message: messages[command] }
  } else if (command === 'GTSPD') {
    const reportType = parseInt(report[1], 10)
    return {
      type: 'Over_Speed',
      status: reportType === 0,
      overSpeedType: 'device',
      message: messages[command][reportType]
    }
  } else if (command === 'GTIGL') {
    const reportType = parseInt(report[1], 16)
    return {
      type: 'DI',
      number: 1,
      status: reportType === 0,
      message: messages[command][reportType === 0 ? '1' : '0']
    }
  } else if (command === 'GTVGL') {
    let reportID = parseInt(report[0], 16)
    const reportType = parseInt(report[1], 16)
    if (reportID === 1) {
      reportID = 'sensor de movimiento'
    } else if (reportID === 2) {
      reportID = 'voltaje de la alimentación externa'
    } else if (reportID === 4) {
      reportID = 'acelerómetro'
    } else if (reportID === 7) {
      reportID = 'sensor de movimiento, voltaje o acelerómetro'
    } else {
      reportID = ''
    }
    return {
      type: 'DI',
      number: 1,
      status: reportType === 0,
      reason: reportID,
      message: messages[command][reportType === 0 ? '1' : '0']
    }
  } else if (command === 'GTIGN') {
    const duration = report !== '' ? parseInt(report, 10) : null
    return {
      type: 'DI',
      number: 1,
      status: true,
      duration,
      message: messages[command]
    }
  } else if (command === 'GTIGF') {
    const duration = report !== '' ? parseInt(report, 10) : null
    return {
      type: 'DI',
      number: 1,
      status: false,
      duration,
      message: messages[command]
    }
  } else if (command === 'GTVGN') {
    const duration = report[0] !== '' ? parseInt(report[0], 10) : null
    return {
      type: 'DI',
      number: 1,
      status: true,
      duration,
      message: messages[command][report[1]]
    }
  } else if (command === 'GTVGF') {
    const duration = report[0] !== '' ? parseInt(report[0], 10) : null
    return {
      type: 'DI',
      number: 1,
      status: false,
      duration,
      message: messages[command][report[1]]
    }
  } else if (command === 'GTPNA') {
    return { type: 'Power', status: true, message: messages[command] }
  } else if (command === 'GTPFA') {
    return { type: 'Power', status: false, message: messages[command] }
  } else if (command === 'GTPNR' || command === 'GTPFR') {
    // GTPNR (power on) and GTPFR (power off) share type and reason codes,
    // and the same code means different things in each ('1' is a firmware
    // update reboot in GTPNR but a low battery shutdown in GTPFR), so `event`
    // names which one it was without having to read the raw.
    return {
      type: 'Power_Reason',
      event: command === 'GTPNR' ? 'Power_On' : 'Power_Off',
      status: command === 'GTPNR',
      dailyWakeup: report === '09' || false,
      reason: report,
      message: messages[command][report]
    }
  } else if (command === 'GTMPN' || command === 'GTEPN') {
    // Change for connected to power supply
    return { type: 'Charge', status: true, message: messages[command] }
  } else if (command === 'GTMPF' || command === 'GTEPF') {
    return { type: 'Charge', status: false, message: messages[command] }
  } else if (command === 'GTBTC') {
    return { type: 'Charging', status: true, message: messages[command] }
  } else if (command === 'GTDRM') {
    return { type: 'Device_Removal', message: messages[command] }
  } else if (command === 'GTSTC') {
    return { type: 'Charging', status: false, message: messages[command] }
  } else if (command === 'GTBPL') {
    return { type: 'Low_Battery', message: messages[command] }
  } else if (command === 'GTIDN') {
    return { type: 'Idling', status: true, message: messages[command] }
  } else if (command === 'GTIDF') {
    const duration = report !== '' ? parseInt(report, 10) : null
    return {
      type: 'Idling',
      status: false,
      duration,
      message: messages[command]
    }
  } else if (command === 'GTJDR') {
    const networks =
      extra === 'gv30cau' ? gv30cauJammingNetworkTypes : jammingNetworkTypes
    const jammingNetwork = networks[report] || null
    return {
      type: 'Jamming',
      status: true,
      gps: false,
      jammingNetwork,
      message: jammingNetwork
        ? `${messages[command]}: ${jammingNetwork}`
        : messages[command]
    }
  } else if (command === 'GTJDS') {
    // extra: Jamming Net, o { net, model } para usar la tabla del modelo
    const net = extra && typeof extra === 'object' ? extra.net : extra
    const networks =
      extra && typeof extra === 'object' && extra.model === 'gv30cau'
        ? gv30cauJammingNetworkTypes
        : jammingNetworkTypes
    return {
      type: 'Jamming',
      status: report === '2',
      gps: false,
      jammingNetwork:
        typeof net !== 'undefined' && net !== '' && net !== false
          ? networks[net] || null
          : null,
      message: messages[command][report]
    }
  } else if (command === 'GTGPJ') {
    // GPS Jamming
    return {
      type: 'Jamming',
      status: report === '3',
      gps: true,
      message: messages[command][report]
    }
  } else if (command === 'GTEPS') {
    return { type: 'External_Low_battery', message: messages[command] }
  } else if (command === 'GTSVR') {
    return {
      type: 'Stolen_Vehicle_Alarm',
      status: report === '0',
      message: messages[command][report]
    }
  } else if (command === 'GTAIS' || command === 'GTMAI') {
    const reportID = parseInt(report[0], 10)
    const reportType = parseInt(report[1], 10)
    // if (reportID === 2) {
    //   return { type: 'SOS_Button', message: messages[command][reportID] }
    // }
    return { type: 'AI', number: reportID, status: reportType === 0 }
  } else if (command === 'GTANT') {
    return {
      type: 'GPS_Antena',
      status: report === '0',
      message: messages[command][report]
    }
    // } else if (command === 'GTSTR') {
    //   return {
    //     type: 'Vehicle_Start_Status',
    //     status: true,
    //     message: messages[command]
    //   }
  } else if (command === 'GTSTP' || command === 'GTLSP') {
    return {
      type: 'Vehicle_Start_Status',
      status: false,
      message: messages[command]
    }
  } else if (command === 'GTRMD') {
    return {
      type: 'Roaming',
      // 2 = roaming en red desconocida: el estado no se puede afirmar
      status: report === '2' ? null : report === '1',
      message: messages[command][report]
    }
  } else if (command === 'GTHBD') {
    return { type: 'Heartbeat', message: messages[command] }
  } else if (command === 'GTSTT') {
    return { type: 'Motion_State_Changed', message: messages[command] }
  } else if (command === 'GTPDP') {
    return { type: 'GPRS_Connection_Established', message: messages[command] }
  } else if (command === 'GTAVC') {
    return {
      type: 'Serial_Communication_Status',
      status: report === '1',
      message: messages[command][report]
    }
  } else if (command === 'GTGSS') {
    return {
      type: 'Gps_Status',
      status: report === '1',
      message: messages[command][typeof report !== 'undefined' ? report : '0']
    }
  } else if (command === 'GTTMP') {
    const number = parseInt(report[0], 10)
    const temperature = extra[1] !== '' ? parseFloat(extra[1]) : null
    // Report Type bit 0: 0 outside / 1 within the range
    // Report Type bit 1: 0 temperature decreases / 1 temperature increases
    const reportType = parseInt(report[1], 16)
    const inside = reportType & 1
    return {
      type: 'Outside_Temperature',
      number,
      deviceID: extra[0],
      status: inside === 0,
      trend: isNaN(reportType)
        ? null
        : reportType & 2
          ? 'increasing'
          : 'decreasing',
      temperature,
      message: messages[command][inside].replace('()', `(${temperature}°C)`)
    }
  } else if (command === 'GTFLA') {
    const before =
      report.split(',')[0] !== null ? parseInt(report.split(',')[0], 10) : 0
    const now =
      report.split(',')[1] !== null ? parseInt(report.split(',')[1], 10) : 0
    const consumption = before - now
    return {
      type: 'Unusual_Fuel_Consumption',
      status: consumption,
      message: messages[command].replace('consumption', consumption)
    }
  } else if (command === 'GTIDA') {
    const status = report.split(',')[1]
      ? parseInt(report.split(',')[1], 10)
      : null
    const driverID = report.split(',')[0] !== null ? report.split(',')[0] : null
    // GV310LAU/GV58LAU: ID Report Type 0 = IDA deshabilitado, 1 = autorizado,
    // 2 = logout, 3 = no autorizado
    const idaMessages = ['gv310lau', 'gv58lau', 'gv75cg'].includes(extra)
      ? messages.GTIDA_V2
      : messages[command]
    return {
      type: 'Driver_Identification',
      status: status === 1,
      reportType: status,
      driverID,
      message: idaMessages[status]
    }
  } else if (command === 'GTDOS') {
    const outputId = report.split(',')[0]
      ? parseInt(report.split(',')[0], 10)
      : null
    const outputStatus = report.split(',')[0] ? report.split(',')[1] : null
    return {
      type: 'DO',
      number: outputId,
      status: outputStatus === '1',
      message: messages[command][outputStatus]
    }
  } else if (command === 'GTDOM') {
    const waveShape = report[0] !== '' ? parseInt(report[0]) : null
    const outputId = report[1] !== '' ? parseInt(report[1]) : null
    return {
      type: 'DO',
      number: outputId,
      wave: waveShape,
      message: messages[command]
    }
  } else if (command === 'GTDAT') {
    return {
      type: 'Serial_Data',
      data: report,
      message: messages[command]
    }
  } else if (command === 'GTDTT') {
    return {
      type: 'Transparent_Data',
      dataType: dataTypes[extra],
      data: report,
      message: messages[command]
    }
  } else if (command === 'GTSOA') {
    return {
      type: 'Shell_Open',
      message: messages[command]
    }
  } else if (command === 'GTNMD') {
    return {
      type: 'Movement',
      status: report === '0',
      message: messages[command][report]
    }
  } else if (command === 'GTHBM') {
    /*
      status:
        0: braking
        1: acceleration
        2: turning
        3: braking turning
        4: acceleration turning
        5: unknown harsh behavior
      */
    const reportType = report[1]
    return {
      type: 'Harsh_Behavior',
      status: parseInt(reportType, 10),
      message: messages[command][reportType]
    }
  } else if (command === 'GTHBE') {
    /*
      status:
        0: braking
        1: acceleration
        2: turning
        3: braking turning
        4: acceleration turning
        5: unknown harsh behavior
      */
    const acc = extra && extra[0]
    const x = acc ? getAccelerationMagnitude(acc.substring(0, 4), 4) : null
    const y = acc ? getAccelerationMagnitude(acc.substring(4, 8), 4) : null
    const z = acc ? getAccelerationMagnitude(acc.substring(8, 12), 4) : null
    const duration = extra ? extra[1] : null
    const magnitude = acc
      ? Number(
          Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2) + Math.pow(z, 2)).toFixed(2)
        ).toString()
      : null
    let message = messages[command][report[1]] || messages[command]['5']
    message = magnitude
      ? message.replace('X', magnitude)
      : message.replace(' de X m/s²', '')
    message = duration
      ? message.replace('Z', duration)
      : message.replace(' durante Z segundos', '')
    return {
      type: 'Harsh_Behavior',
      status: parseInt(report[1], 10),
      calibration: report[0] === '2',
      duration,
      magnitude,
      xyz: { x, y, z },
      message
    }
  } else if (command === 'GTCRA') {
    // Los modelos sin <Crash Counter> (GV75W y anteriores) pasan null
    const counter = report ? parseInt(report, 16) : NaN
    return {
      type: 'Crash',
      status: true,
      counter: isNaN(counter) ? null : counter,
      message: messages[command]
    }
  } else if (command === 'GTDOG') {
    /*
      status:
        1: Reboot for time based working mode
        2: Reboot for ignition on workinkg mode
        3: Input triggered reboot
        4: GSM watchdog reboot
        5: GPRS watchdog reboot
        6: Reboot because of fail in sending message
      */
    // const reportID = parseInt(report[0], 10)
    const reportType = report[1]
    return {
      type: 'Watchdog_Protocol',
      status: parseInt(reportType, 10),
      message: messages[command][reportType]
    }
  } else if (command === 'GTGEO') {
    return {
      type: 'Device_Geofence'
    }
  } else if (
    command === 'GTALC' ||
    command === 'GTALM' ||
    command === 'GTALS'
  ) {
    return {
      type: command,
      status: getConfigName(report),
      message: report
    }
  } else if (command === 'GTCID') {
    return {
      type: command,
      status: 'CONFIG',
      message:
        report !== ''
          ? messages[command].replace('data', report)
          : messages[command].replace('data', '-')
    }
  } else if (command === 'GTUPD' || command === 'GTEUD') {
    /*
      Firmware update (FOTA) status, reply to AT+GTUPD.
      GTUPD: Code, Reserved | Download Times, Send Time, Count
      GTEUD: Code, Reserved | Download Times, Identifier Number, 4 Reserved,
             Send Time, Count (Extended Status Report = 1)
      x in the code is the Update Type: 0 BB, 1 MCU, 4 BLE.
    */
    const parsedData = report.split(',')
    const fota = getFotaCode(parsedData[4], messages.GTUPD)
    return {
      type: command,
      ...fota,
      downloadTimes:
        fota.stage === 2 && parsedData[5] !== ''
          ? parseInt(parsedData[5], 10)
          : null,
      identifier:
        command === 'GTEUD' && parsedData[6] !== '' ? parsedData[6] : null
    }
  } else if (command === 'GTCFU') {
    /*
      CAN100 FOTA status, reply to AT+GTCFU.
      Code, New Version (optional, sent on 3x1), Send Time, Count
      x in the code is the Update Type: 0 CAN100 firmware, 1 CAN100 config.
      The meanings of the codes differ from GTUPD.
    */
    const parsedData = report.split(',')
    return {
      type: command,
      ...getFotaCode(parsedData[4], messages.GTCFU),
      newVersion: parsedData[5] !== '' ? parsedData[5] : null
    }
  } else if (command === 'GTCVN') {
    // CAN100 software version, reply to AT+GTRTO CVN
    const canVersion = report.split(',')[4]
    return {
      type: command,
      canVersion: canVersion !== '' ? canVersion : null,
      message:
        canVersion !== ''
          ? messages[command].replace('data', canVersion)
          : messages[command].replace(': data', '')
    }
  } else if (command === 'GTCSN') {
    // CAN100 serial number, reply to AT+GTRTO CSN. Kept as sent (string)
    const canSerial = report.split(',')[4]
    return {
      type: command,
      canSerial: canSerial !== '' ? canSerial : null,
      message:
        canSerial !== ''
          ? messages[command].replace('data', canSerial)
          : messages[command].replace(': data', '')
    }
  } else if (command === 'GTCML') {
    /*
      CAN100 synchronized car model, reply to AT+GTRTO CML.
      Car Model ID, Car Name, Sync Status, 2 Reserved, Send Time, Count.
      Car Name is free ASCII, so it is read between the fixed fields from both
      ends in case it carries commas. When it is "sync", the id is the class
      chosen by the auto synchronization, not a Queclink car model id.
    */
    const parsedData = report.split(',')
    const n = parsedData.length
    const modelId = parsedData[4]
    const modelName = parsedData.slice(5, n - 5).join(',')
    const syncStatus = parsedData[n - 5]
    return {
      type: command,
      modelId: modelId !== '' ? parseInt(modelId, 10) : null,
      modelName: modelName !== '' ? modelName : null,
      isClass: modelName.trim().toLowerCase() === 'sync',
      syncStatus: syncStatus !== '' ? parseInt(syncStatus, 10) : null,
      message: getCanModelMessage(
        messages[command],
        modelId,
        modelName,
        syncStatus
      )
    }
  } else if (command === 'GTSCS') {
    /*
      calibrationStatus:
        0: self calibration disabled
        1: self calibration not done
        2: self calibration done
    */
    const calibrationStatus = report.split(',')[4]
    return {
      type: command,
      status: 'CONFIG',
      selfCalibration: calibrationStatus === '2',
      calibrationStatus:
        calibrationStatus !== '' ? parseInt(calibrationStatus, 10) : null,
      message: messages[command][calibrationStatus] || ''
    }
  } else if (command === 'GTLBA') {
    const type = report[0]
    const serial = report[1]
    return {
      type: command,
      status: 'BT_Low_Battery',
      serialNumber: serial !== '' ? parseInt(serial, 16) : null,
      message: messages[command][type]
    }
  } else if (command === 'GTATI' && typeof report === 'string') {
    const ati = getAti(report.split(','))
    const parts = []
    if (ati.firmwareName) parts.push(`FW: ${ati.firmwareName}`)
    if (ati.hardwareVersion && ati.hardwareVersion.name) {
      parts.push(`HW: ${ati.hardwareVersion.name}`)
    }
    return {
      type: command,
      status: 'CONFIG',
      ...ati,
      message: parts.length
        ? `${messages[command]}: ${parts.join(' - ')}`
        : messages[command]
    }
  } else if (command === 'GTCSQ' || command === 'GTATI') {
    return {
      type: command,
      status: 'CONFIG',
      message: report
    }
  } else if (command === 'GTVER') {
    /*
      report: [Software Version, Hardware Version, MCU Version (GV75W)].
      `value` is kept for current consumers but it is deprecated: it loses
      information (0A01 and 0A0A both give 10.1). Use raw, major, minor, name.
    */
    const withValue = raw => {
      const version = getHexVersion(raw)
      return version ? { ...version, value: parseFloat(getVersion(raw)) } : null
    }
    const firmware = withValue(report[0])
    const hardware = withValue(report[1])
    const alarm = {
      type: command,
      status: 'CONFIG',
      firmware,
      hardware,
      message:
        firmware && hardware
          ? messages[command]
              .replace('data0', firmware.name || firmware.raw)
              .replace('data1', hardware.name || hardware.raw)
          : 'Datos de versión incompletos'
    }
    if (report.length > 2) {
      alarm.mcu = getHexVersion(report[2])
    }
    return alarm
  } else if (command === 'GTBCS') {
    return { type: 'Bluetooth_Connected', message: messages[command] }
  } else if (command === 'GTBDS') {
    return { type: 'Bluetooth_Disonnected', message: messages[command] }
  } else if (command === 'GTBAA') {
    const mac = extra[1].mac
    if (report === '00') {
      // Accessory voltage under the <Low Voltage Threshold> of its AT+GTBAS.
      // <Index> is hex: 0xFF is a WKF300 and 0xFE any other beacon, neither
      // has an AT+GTBAS index.
      const index = parseInt(extra[0], 16)
      const number = isNaN(index) || index >= 0xfe ? null : index
      const voltage =
        extra[1].batteryLevel !== null ? extra[1].batteryLevel / 1000 : null
      const percentage = extra[1].batteryPercentage
      const detail =
        voltage !== null
          ? ` (${voltage} V)`
          : percentage !== null
            ? ` (${percentage}%)`
            : ''
      return {
        type: 'Bluetooth_Low_Battery',
        number,
        deviceID: mac,
        accessory: extra[1].accesory,
        voltage,
        batteryPercentage: percentage,
        message: `${messages[command][report]}${detail}`
      }
    } else if (['01', '02', '03'].includes(report)) {
      const number = parseInt(extra[0])
      const temperature = extra[2].enhancedTemperature
        ? extra[2].enhancedTemperature
        : extra[2].temperature
      const status = report !== '03' // 01 & 02 means outside range, 03 means inside range
      return {
        type: 'Outside_Temperature',
        number,
        deviceID: mac,
        status,
        temperature,
        message: messages[command][report].replace('()', `(${temperature}°C)`)
      }
    } else if (
      report === '20' ||
      (report === '04' && ['GV58LAU', 'GV75CG'].includes(extra[3]))
    ) {
      // Button pressed
      const number = parseInt(extra[0])
      const voltage = extra[1].batteryLevel ? extra[1].batteryLevel : null
      return {
        type: 'SOS_Button',
        number,
        deviceID: mac,
        voltage,
        message: messages[command][report]
      }
    } else if (['07', '08', '09'].includes(report)) {
      const number = parseInt(extra[0])
      const humidity = extra[2].humidity ? extra[2].humidity : null
      const status = report !== '09' // 07 & 08 means outside range, 09 means inside range
      return {
        type: 'Outside_Humidity',
        number,
        deviceID: mac,
        status,
        humidity,
        message: messages[command][report].replace('()', `(${humidity}%)`)
      }
    } else if (['0E', '0F', '10'].includes(report)) {
      const number = parseInt(extra[0])
      const pressure = extra[2].tirePresure ? extra[2].tirePresure : null
      const status = report !== '10' // 0E & 0F means outside range, 10 means inside range
      return {
        type: 'Outside_Tire_Pressure',
        number,
        deviceID: mac,
        status,
        pressure,
        message: messages[command][report].replace('()', `(${pressure}kPa)`)
      }
    } else if (report === '15') {
      const number = parseInt(extra[0])
      const status = extra[2].relay.state === 1
      const humanStatus = status ? 'activado' : 'desactivado'
      const configResult = extra[2].relay.configResult
        ? extra[2].relay.configResult
        : null
      // When the device could not reach the relay, the state is not confirmed
      const failed = configResult !== null && configResult !== 'Success'
      return {
        type: 'Relay_BLE',
        number,
        deviceID: mac,
        status,
        configResult,
        message: failed
          ? `Relay bluetooth: ${relayBLEErrors[configResult] || 'error'}`
          : messages[command][report].replace('__', `${humanStatus}`)
      }
    } else {
      return {
        type: 'Bluetooth_Alarm',
        message: messages[command][report]
      }
    }
  } else if (command === 'GSENSOR') {
    return {
      type: 'Motion',
      message: messages[command][report]
    }
  } else if (command === 'LIGHT') {
    return {
      type: 'Light',
      message: messages[command]
    }
  } else {
    return {
      type: command,
      message: messages[command] ? messages[command] : report || ''
    }
  }
}

/*
  Creates default output
*/
const createDefaultOut = (size, defaultValue) => {
  return Object.fromEntries(
    Array.from({ length: size }, (_, i) => [i + 1, defaultValue])
  )
}

/*
  Converst num to base number
*/
const ConvertBase = num => {
  return {
    from: function (baseFrom) {
      return {
        to: function (baseTo) {
          return parseInt(num, baseFrom).toString(baseTo)
        }
      }
    }
  }
}

/*
  Converts binary to decimal number
*/
const bin2dec = num => {
  return ConvertBase(num).from(2).to(10)
}

/*
  Converts binary to hexadecimal number
*/
const bin2hex = num => {
  return ConvertBase(num).from(2).to(16)
}

/*
  Converts decimal to binary number
*/
const dec2bin = num => {
  return ConvertBase(num).from(10).to(2)
}

/*
  Converts decimal to hexadecimal number
*/
const dec2hex = num => {
  return ConvertBase(num).from(10).to(16)
}

/*
  Converts hexadecimal to binary number
*/
const hex2bin = num => {
  return ConvertBase(num).from(16).to(2)
}

/*
  Converts hexadecimal to decimal number
*/
const hex2dec = num => {
  return ConvertBase(num).from(16).to(10)
}

/*
  Return hexadecimal number with n digits
*/
const nHexDigit = (num, n) => {
  let hex = num
  while (hex.length < n) {
    hex = `0${hex}`
  }
  return hex
}

/*
  Return the sum of ones in hexadecimal number
*/
const sumOnes = num => {
  let sum = 0
  const bin = hex2bin(num)
  for (let i = 0; i < bin.length; i++) {
    sum += parseInt(bin[i])
  }
  return sum
}

/*
  Parses date
*/
const parseDate = date => {
  if (!date) return null
  return new Date(
    `${date.replace(
      /(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/,
      '$1-$2-$3T$4:$5:$6'
    )}+00:00`
  )
}

/*
  FRI/ERI con más de un punto: el punto principal del mensaje es el ÚLTIMO
  (el más reciente). moreData queda con los anteriores en orden cronológico.
  Todos los campos del punto principal salen del mismo punto. Si el ERI
  reemplazó la velocidad por la del CAN (gpsSpeed), se mantiene la del CAN y
  gpsSpeed pasa a ser la del último punto.
*/
const promoteLastPoint = (data, parsedData, firstGnssIx, opts = {}) => {
  const number = opts.number
  if (!number || number < 2) return data
  const sat = Number(opts.satelliteInfo) || 0
  const trig = Number(opts.gnssTrigger) || 0
  const acc = Number(opts.accuracyInfo) || 0
  const step = 12 + sat + trig + acc
  const val = (ix, fn) =>
    parsedData[ix] !== undefined && parsedData[ix] !== ''
      ? fn(parsedData[ix])
      : null
  const points = []
  for (let i = 0; i < number; i++) {
    const g = firstGnssIx + step * i
    const extraIx = g + 12
    points.push({
      raw: { mcc: parsedData[g + 7], mnc: parsedData[g + 8] },
      point: {
        loc: {
          type: 'Point',
          coordinates: [
            parseFloat(parsedData[g + 4]),
            parseFloat(parsedData[g + 5])
          ]
        },
        speed: val(g + 1, parseFloat),
        gpsStatus: checkGps(
          parseFloat(parsedData[g + 4]),
          parseFloat(parsedData[g + 5])
        ),
        hdop: val(g, parseFloat),
        azimuth: val(g + 2, parseFloat),
        altitude: val(g + 3, parseFloat),
        datetime: val(g + 6, parseDate),
        mcc: val(g + 7, x => parseInt(x, 10)),
        mnc: val(g + 8, x => parseInt(x, 10)),
        lac: val(g + 9, x => parseInt(x, 16)),
        cid: val(g + 10, x => parseInt(x, 16)),
        satellites: sat ? val(extraIx, x => parseInt(x, 10)) : null,
        gnssTrigger: trig ? val(extraIx + sat, x => gnssTriggerTypes[x]) : null,
        Hdop: acc ? val(extraIx + sat + trig, parseFloat) : null,
        Vdop: acc ? val(extraIx + sat + trig + 1, parseFloat) : null,
        Ddop: acc ? val(extraIx + sat + trig + 2, parseFloat) : null
      }
    })
  }
  const last = points[number - 1]
  const top = Object.assign({}, last.point)
  top.mcc =
    last.raw.mcc !== undefined && last.raw.mcc !== ''
      ? latamMcc[parseInt(last.raw.mcc, 10)] ||
        (opts.mccDefault ? latamMcc.default : undefined)
      : null
  top.mnc =
    last.raw.mnc !== undefined && last.raw.mnc !== ''
      ? getMNC(last.raw.mcc, last.raw.mnc)
      : null
  // Solo se reemplazan los campos que el parser del modelo ya entrega
  Object.keys(top).forEach(k => {
    if (!(k in data)) delete top[k]
  })
  if (data.gpsSpeed !== undefined) {
    data.gpsSpeed = top.speed
    delete top.speed
  }
  const moreData = points.slice(0, number - 1).map((p, i) => {
    const item = { index: i + 1 }
    Object.keys(p.point).forEach(k => {
      if (k === 'gnssTrigger' && !trig && !('gnssTrigger' in data)) return
      item[k] = p.point[k]
    })
    return item
  })
  return Object.assign(data, top, { moreData })
}

/*
  Paquetes que acompañan a un choque (AT+GTCRA): GTCRD (aceleración antes y
  después), GTACC (75 muestras), GTCRG (GNSS antes y después) y GTCRE (fin de
  la detección). Son iguales en todos los modelos salvo el <Crash Counter> del
  GTCRD, que el GV75W no trae, así que los campos se ubican desde el final o
  desde la hora GNSS.
*/
const crashPackets = ['GTCRD', 'GTACC', 'GTCRG', 'GTCRE']

const isCrashPacket = command => crashPackets.includes(command)

/*
  Muestras de 12 caracteres: X, Y y Z de 4 hex en complemento a dos.
*/
const parseAccelerationSamples = data => {
  const samples = []
  if (!data) return samples
  const toInt = h => {
    const n = parseInt(h, 16)
    return n > 0x7fff ? n - 0x10000 : n
  }
  for (let i = 0; i + 12 <= data.length; i += 12) {
    samples.push({
      x: toInt(data.substr(i, 4)),
      y: toInt(data.substr(i + 4, 4)),
      z: toInt(data.substr(i + 8, 4))
    })
  }
  return samples
}

const getCrashPacket = (command, parsedData) => {
  const messages = langs.es
  const val = (ix, fn) =>
    ix >= 0 && parsedData[ix] !== undefined && parsedData[ix] !== ''
      ? fn(parsedData[ix])
      : null
  const last = parsedData.length - 1
  const sentTime = val(last - 1, parseDate)
  const result = { datetime: sentTime, loc: null, gpsStatus: false }

  if (command === 'GTCRD') {
    // ...,[Crash Counter],<Data Type>,<Total Frame>,<Frame Number>,<Data>,<Send Time>,<Count>
    const dataIx = last - 2
    const dataType = val(dataIx - 3, x => parseInt(x, 16)) || 0
    const axis = (detected, negative) =>
      dataType & detected ? (dataType & negative ? '-' : '+') : null
    const counter =
      dataIx - 4 >= 4 ? val(dataIx - 4, x => parseInt(x, 16)) : null
    const before = (dataType & 1) === 0
    result.alarm = {
      type: 'Crash_Acceleration',
      counter,
      before,
      message: messages[command][before ? '0' : '1']
    }
    result.crash = {
      counter,
      before,
      direction: { x: axis(2, 4), y: axis(8, 16), z: axis(32, 64) },
      totalFrames: val(dataIx - 2, x => parseInt(x, 10)),
      frame: val(dataIx - 1, x => parseInt(x, 10)),
      samples: parseAccelerationSamples(parsedData[dataIx])
    }
  } else if (command === 'GTACC') {
    result.alarm = { type: 'Acceleration_Data', message: messages[command] }
    result.crash = { samples: parseAccelerationSamples(parsedData[4]) }
  } else if (command === 'GTCRG') {
    // <Data Type>,<GNSS Validity Number>, y por punto: <Index>,<Accuracy>,
    // <Speed>,<Azimuth>,<Altitude>,<Longitude>,<Latitude>,<GNSS UTC Time>
    const before = parsedData[4] === '0'
    const number = val(5, x => parseInt(x, 10)) || 0
    const points = []
    for (let i = 0, ix = 6; i < number && ix + 7 < last - 1; i++, ix += 8) {
      const lng = parseFloat(parsedData[ix + 5])
      const lat = parseFloat(parsedData[ix + 6])
      points.push({
        index: val(ix, x => parseInt(x, 10)),
        loc: { type: 'Point', coordinates: [lng, lat] },
        gpsStatus: checkGps(lng, lat),
        hdop: val(ix + 1, parseFloat),
        speed: val(ix + 2, parseFloat),
        azimuth: val(ix + 3, parseFloat),
        altitude: val(ix + 4, parseFloat),
        datetime: val(ix + 7, parseDate)
      })
    }
    // El punto principal es el más cercano al choque
    const main = (before ? points.slice().reverse() : points).find(
      p => p.gpsStatus
    )
    if (main) {
      Object.assign(result, {
        loc: main.loc,
        gpsStatus: true,
        speed: main.speed,
        hdop: main.hdop,
        azimuth: main.azimuth,
        altitude: main.altitude
      })
    }
    result.alarm = {
      type: 'Crash_Information',
      before,
      message: messages[command][before ? '0' : '1']
    }
    result.gnssData = points
  } else if (command === 'GTCRE') {
    // Posición alrededor de <GNSS UTC Time>; al final <Max Acceleration Data>,
    // <Stable Acceleration Data>, <Mileage>, <Send Time>, <Count Number>
    let t = -1
    for (let i = 10; i < last - 1; i++) {
      if (/^\d{14}$/.test(parsedData[i])) {
        t = i
        break
      }
    }
    if (t !== -1) {
      const lng = parseFloat(parsedData[t - 2])
      const lat = parseFloat(parsedData[t - 1])
      Object.assign(result, {
        loc: { type: 'Point', coordinates: [lng, lat] },
        gpsStatus: checkGps(lng, lat),
        hdop: val(t - 6, parseFloat),
        speed: val(t - 5, parseFloat),
        azimuth: val(t - 4, parseFloat),
        altitude: val(t - 3, parseFloat),
        datetime: val(t, parseDate) || sentTime,
        mcc: val(t + 1, x => latamMcc[parseInt(x, 10)]),
        mnc:
          parsedData[t + 1] && parsedData[t + 2]
            ? getMNC(parsedData[t + 1], parsedData[t + 2])
            : null,
        lac: val(t + 3, x => parseInt(x, 16)),
        cid: val(t + 4, x => parseInt(x, 16))
      })
    }
    // El manual trae campos sin documentar entre medio (ej. "220100" y "37"),
    // así que las aceleraciones se ubican como los dos campos de 12 hex.
    const isAcc = x => /^[0-9a-fA-F]{12}$/.test(x || '')
    let a = -1
    for (let i = t !== -1 ? t + 5 : 4; i < last - 2; i++) {
      if (isAcc(parsedData[i]) && isAcc(parsedData[i + 1])) {
        a = i
        break
      }
    }
    const [maxAcc] = a !== -1 ? parseAccelerationSamples(parsedData[a]) : []
    const [stableAcc] =
      a !== -1 ? parseAccelerationSamples(parsedData[a + 1]) : []
    result.alarm = { type: 'Crash_End', message: messages[command] }
    result.crash = {
      maxAcceleration: maxAcc || null,
      stableAcceleration: stableAcc || null
    }
    result.odometer = val(last - 2, parseFloat)
  }
  return result
}

module.exports = {
  getHexVersion,
  getFirmwareName,
  crashPackets,
  isCrashPacket,
  getCrashPacket,
  promoteLastPoint,
  langs,
  patterns,
  nackCauses,
  OBDIIProtocols,
  states,
  uartDeviceTypes,
  networkTypes,
  lteNetworkTypes,
  gpsSignalStrength,
  externalGPSAntennaOptions,
  peerRoles,
  peerAddressesTypes,
  disconnectionReasons,
  bluetoothAccessories,
  bluetoothModels,
  bleTempHumSensors,
  beaconModels,
  beaconTypes,
  relayBLEResults,
  dTimeStates,
  parseCanData,
  getExternalPowerCharge,
  dWorkingStates,
  gnssTriggerTypes,
  jammingSateTypes,
  latamMcc,
  getDevice,
  getProtocolVersion,
  checkGps,
  includeJammingSate,
  includeSatellites,
  includeGnssTrigger,
  includeStatus,
  includeGnnsAccuracy,
  getAccelerationMagnitude,
  getCalibrationMatrix,
  getTempInCelciousDegrees,
  getFuelConsumption,
  getHoursForHourmeter,
  getSignalStrength,
  getSignalPercentage,
  getBerQuality,
  getInfDigitalPorts,
  getCanData,
  getBleTempInCelciousDegrees,
  getBleHumidityInRH,
  getTirePressureInPSI,
  getBleData,
  getAlarm,
  createDefaultOut,
  bin2dec,
  bin2hex,
  dec2bin,
  dec2hex,
  hex2bin,
  hex2dec,
  nHexDigit,
  sumOnes,
  parseDate,
  getMNC
}
