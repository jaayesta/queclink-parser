'use strict'

const utils = require('./utils.js')
const gv200 = require('./gv200.js')
const gv300 = require('./gv300.js')
const gv300w = require('./gv300w.js')
const gv75w = require('./gv75w.js')
const gmt100 = require('./gmt100.js')
const gv55 = require('./gv55.js')
const gl300 = require('./gl300.js')
const gv500 = require('./gv500.js')
const gv800w = require('./gv800w.js')
const gv600w = require('./gv600w.js')
const gl50 = require('./gl50.js')
const gv50p = require('./gv50p.js')
const gv310lau = require('./gv310lau.js')
const gv350ceu = require('./gv350ceu.js')
const gv58lau = require('./gv58lau.js')
const gv75cg = require('./gv75cg.js')
const gv57cg = require('./gv57cg.js')
const gl533cg = require('./gl533cg.js')
const gv30cau = require('./gv30cau.js')

/*
  Checks if raw is a GL533CG (hex) message (binary format only).
  ASCII messages like +RESP:GTFRI,... are comma-separated and must not be treated as hex.
*/
const isHex = raw => {
  if (typeof raw === 'string' && raw.indexOf(',') !== -1) {
    return false
  }
  return (
    (Buffer.isBuffer(raw) &&
      (raw[0] === 0x2b || raw[0] === 0x2d) &&
      raw[1] === 0x00 &&
      raw[raw.length - 1] === 0x24) ||
    (typeof raw === 'string' && /^\+.*[$]$/.test(raw))
  )
}

/*
  Checks if raw comes from a Queclink device
*/
const isQueclink = raw => {
  if (
    // Normal Queclink devices
    utils.patterns.message.test(raw.toString()) ||
    utils.patterns.ack.test(raw.toString()) ||
    utils.patterns.bufferMessage.test(raw.toString()) ||
    utils.patterns.nack.test(raw.toString())
  ) {
    return true
  } else if (
    // GL533CG (hex)
    isHex(raw)
  ) {
    return true
  }
  return false
}

/*
  Checks if raw is a heartbeat message
*/
const isHeartBeat = raw => {
  if (utils.patterns.heartbeat.test(raw.toString())) {
    return true
  }
  return false
}

/*
  Gets the ACK command to Hearbeat message
*/
const getAckHeartBeat = (protocolVersion, count) => {
  return `+SACK:GTHBD,${protocolVersion},${count}$`
}

/*
  Returns the ACK for the given data
*/
const getAck = serial => {
  const count = utils.nHexDigit(utils.dec2hex(serial), 4).toUpperCase()
  return `+SACK:${count}$`
}

/*
  Returns the reboot command
*/
const getRebootCommand = (password, serial) => {
  if (password === 'gl533cg#') {
    return `AT@RTO=${password},3,,,,,,${serial}$`
  }
  serial = serial || '0000'
  return `AT+GTRTO=${password},3,,,,,,${serial}$`
}

/*
  Returns the imei
*/
const getImei = raw => {
  let imei = null
  raw = raw.toString()
  const isValid =
    Object.keys(utils.patterns)
      .map(x => utils.patterns[x].test(raw))
      .find(x => x === true) || false
  if (isValid) {
    const parsedData = raw.split(',')
    imei = parsedData[2]
  }
  return imei ? imei.toString() : null
}

/*
  Parses the raw data
*/
const parse = (raw, options) => {
  let result = { type: 'UNKNOWN', raw: raw.toString() }
  options = options || {}
  if (
    utils.patterns.message.test(raw.toString()) ||
    utils.patterns.ack.test(raw.toString()) ||
    utils.patterns.nack.test(raw.toString()) ||
    utils.patterns.bufferMessage.test(raw.toString()) ||
    isHex(raw)
  ) {
    const device = isHex(raw) ? 'GL533CG' : utils.getDevice(raw.toString())
    if (
      utils.patterns.ack.test(raw.toString()) &&
      !utils.patterns.heartbeat.test(raw.toString())
    ) {
      result = getAckCommand(raw.toString(), options.lang)
    } else if (utils.patterns.nack.test(raw.toString())) {
      result = getNackCommand(raw.toString(), options.lang)
    } else if (device === 'GV300W') {
      result = gv300w.parse(raw.toString())
    } else if (device === 'GV310LAU') {
      result = gv310lau.parse(raw.toString())
    } else if (device === 'GV30CAU') {
      result = gv30cau.parse(raw.toString())
    } else if (device === 'GV350CEU') {
      result = gv350ceu.parse(raw.toString())
    } else if (device === 'GV58LAU') {
      result = gv58lau.parse(raw.toString())
    } else if (device === 'GV57CG') {
      result = gv57cg.parse(raw.toString())
    } else if (device === 'GV75CG') {
      result = gv75cg.parse(raw.toString())
    } else if (device === 'GV75W') {
      result = gv75w.parse(raw.toString())
    } else if (device === 'GV300') {
      result = gv300.parse(raw.toString())
    } else if (device === 'GV200') {
      result = gv200.parse(raw.toString())
    } else if (device === 'GV500' || device === 'GV500MAP') {
      result = gv500.parse(raw.toString())
    } else if (device === 'GV55' || device === 'GV55W') {
      result = gv55.parse(raw.toString(), device)
    } else if (device === 'GMT100') {
      result = gmt100.parse(raw.toString())
    } else if (device === 'GL300' || device === 'GL300W') {
      result = gl300.parse(raw.toString())
    } else if (device === 'GV800W') {
      result = gv800w.parse(raw.toString())
    } else if (device === 'GV600W') {
      result = gv600w.parse(raw.toString())
    } else if (device === 'GL50' || device === 'GL50B') {
      result = gl50.parse(raw.toString())
    } else if (device === 'GV50P') {
      result = gv50p.parse(raw.toString())
    } else if (device === 'GL533CG') {
      result = gl533cg.parse(raw)
    }
  }
  return result
}

/*
  Returns the ack command
*/
const getAckCommand = (raw, lang) => {
  const messages = utils.langs[lang] || utils.langs.es
  const rawData = raw.substr(0, raw.length - 1)
  const parsedData = rawData.split(',')
  const command = parsedData[0].split(':')
  const isGT = command[1].startsWith('GT')

  const data = {
    raw: rawData,
    rawCommand: command[1],
    manufacturer: 'queclink',
    device: 'Queclink-COMMAND-OK',
    type: 'ok',
    serial:
      parsedData[parsedData.length - 3] !== ''
        ? parseInt(utils.hex2dec(parsedData[parsedData.length - 3]), 10)
        : null,
    counter: parseInt(utils.hex2dec(parsedData[parsedData.length - 1]), 10),
    datetime:
      parsedData[parsedData.length - 2] !== ''
        ? utils.parseDate(parsedData[parsedData.length - 2])
        : null,
    message: isGT
      ? messages['+ACK'][command[1]] || messages.default
      : messages['+ACK'][`GT${command[1]}`] || messages.default
  }

  if (command[1] === 'GTSPD') {
    data.command = 'SETOVERSPEEDALARM'
  } else if (command[1] === 'GTOUT') {
    data.command = 'SETIOSWITCH'
  } else if (command[1] === 'RTO') {
    data.message =
      messages['+ACK'][`GT${command[1]}`][parsedData[5]] || messages.default
  } else if (command[1] === 'GTRTO') {
    data.message =
      messages['+ACK'][command[1]][parsedData[4]] || messages.default
    if (parsedData[4] === 'RESET') {
      data.command = 'CLEARBUF'
    } else if (parsedData[4] === 'REBOOT') {
      data.command = 'REBOOT'
    } else if (parsedData[4] === 'RTL') {
      data.command = 'REQUESTCURRENTPOSITION'
    }
  } else if (command[1] === 'GTJBS') {
    data.command = 'ANTIJAMMER'
  } else {
    data.command = 'CONFIG'
  }
  return data
}

/*
  Returns the Nack command
*/
const getNackCommand = (raw, lang) => {
  const rawData = raw.substr(0, raw.length - 1)
  const parsedData = rawData.split(',')
  const command = parsedData[0].split(':')
  const nackCause =
    utils.nackCauses[
      utils.hex2dec(parsedData[parsedData.length - 4]).toString()
    ] || 'Unknown'

  const data = {
    raw: rawData,
    rawCommand: command[1],
    manufacturer: 'queclink',
    device: 'Queclink-COMMAND-NOT-OK',
    type: 'notok',
    serial:
      parsedData[parsedData.length - 3] !== ''
        ? parseInt(utils.hex2dec(parsedData[parsedData.length - 3]), 10)
        : null,
    counter: parseInt(utils.hex2dec(parsedData[parsedData.length - 1]), 10),
    datetime:
      parsedData[parsedData.length - 2] !== ''
        ? utils.parseDate(parsedData[parsedData.length - 2])
        : null,
    message: `${nackCause} en instrucción ${command[1]}`
  }

  return data
}

/*
  Firmware version reading per model. The model comes from the protocol
  version of the report header (e.g. '6E0E00'), not from the password nor
  the vehicle's registered model, which may be wrong.
  - 1C: AT+GTRTO Read ATI with the ATI mask of each model (answers GTATI).
  - 8: AT+GTRTO Read version (answers GTVER), for models without 1C.
  Sources: GV310LAU 14.00, GV58LAU 11.02, GV30CAU 3.02, GV57CG 4.02 and
  GV75CG 7.04 (1C); GV75W 8.00 and GV300W 17.02 (8). Other models get '',
  as does a missing or unknown header: parseCommand gives '' for what it
  does not know, and the parser service sends nothing then.
*/
const firmwareVersionReads = {
  GV310LAU: (password, serialId) =>
    `AT+GTRTO=${password},1C,001C1331,0,,,,${serialId}$`,
  GV58LAU: (password, serialId) =>
    `AT+GTRTO=${password},1C,001C1031,0,,,,${serialId}$`,
  GV30CAU: (password, serialId) =>
    `AT+GTRTO=${password},1C,00181001,0,,,,${serialId}$`,
  GV57CG: (password, serialId) =>
    `AT+GTRTO=${password},1C,00181001,0,,,,${serialId}$`,
  // FW, BT FW, BT boot, HW, Sensor ID and IMEI: no MCU nor Flash ID bits
  GV75CG: (password, serialId) =>
    `AT+GTRTO=${password},1C,00181031,0,,,,${serialId}$`,
  GV75W: (password, serialId) => `AT+GTRTO=${password},8,,,,,,${serialId}$`,
  GV300W: (password, serialId) => `AT+GTRTO=${password},8,,,,,,${serialId}$`
}

const getFirmwareVersionCommand = (protocolVersion, password, serialId) => {
  if (typeof protocolVersion !== 'string' || protocolVersion === '') return ''
  const { deviceType } = utils.getProtocolVersion(protocolVersion.toUpperCase())
  const read = deviceType && firmwareVersionReads[deviceType]
  return read ? read(password, serialId) : ''
}

/*
  Parses the Websocket command into Queclink Command
*/
const parseCommand = data => {
  let command = ''
  const password = data.password || '000000'
  const serial = data.serial || 0
  const serialId = utils.nHexDigit(utils.dec2hex(serial), 4)

  let state,
    digit,
    port,
    maxSpeed,
    interval,
    validity,
    mode,
    prevOutputs,
    prevDurations,
    prevToggles

  // Digital Outputs
  if (/^[1-4]{1}_(on|off)$/.test(data.instruction)) {
    /*
      AT+GTOUT=gv800w,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,F,0,0,0,0,0,FFFF$
      AT+GTOUT=gv800w,0,0,0,0,0,0,0,0,0,0,0,0,0,0,,,0426$
    */
    const _data = data.instruction.split('_')
    port = parseInt(_data[0], 10)
    state = _data[1]
    prevOutputs = data.previousOutput || utils.createDefaultOut(5, false)
    prevDurations = data.previousDuration || utils.createDefaultOut(5, 0)
    prevToggles = data.previousToggle || utils.createDefaultOut(5, 0)

    const outputs = Object.keys(prevOutputs).map(key =>
      prevOutputs[key] === true ? 1 : 0
    )
    outputs[0] = !outputs[0] ? 0 : outputs[0]
    outputs[1] = !outputs[1] ? 0 : outputs[1]
    outputs[2] = !outputs[2] ? 0 : outputs[2]
    outputs[3] = !outputs[3] ? 0 : outputs[3]
    outputs[4] = !outputs[4] ? 0 : outputs[4]
    digit = state === 'on' ? 1 : 0
    outputs[port - 1] = digit
    const do1 = `${outputs[0]},${prevDurations['1']},${prevToggles['1']}`
    const do2 = `${outputs[1]},${prevDurations['2']},${prevToggles['2']}`
    const do3 = `${outputs[2]},${prevDurations['3']},${prevToggles['3']}`
    const do4 = `${outputs[3]},${prevDurations['4']},${prevToggles['4']}`
    const do5 = `${outputs[4]},${prevDurations['5']},${prevToggles['5']}`
    const longOperation = data.longOperation || false ? '1' : ''
    const dosReport = data.dosReport || false ? data.dosReport : 0
    // const dos = `${outputs[port - 1]},${prevDurations[_data[0]]},${prevToggles[_data[0]]}`.split(',')
    // const wave5 = dosReport ?
    if (data.device_serie === 'GV' && password === 'gv57cg') {
      command = `AT+GTDOS=${password},,,1,${do1},,,${dosReport},0,5,,,,${serialId}$`
    } else if (data.device_serie === 'GV' && password === 'gv30cau') {
      command = `AT+GTDOS=${password},0,1,1,${do1},,,${dosReport},0,5,,,,${serialId}$`
    } else if (data.device_serie === 'GV' && password === 'gv58lau') {
      command = `AT+GTDOS=${password},0,3,1,${do1},0,,2,${do2},0,,3,${do3},0,,0,,,${dosReport},,,${serialId}$`
    } else if (
      data.device &&
      data.device.serie === 'GV' &&
      password.includes('lau')
    ) {
      command = `AT+GTOUT=${password},${do1},${do2},${do3},${do4},${longOperation},${dosReport},,,${serialId}$`
    } else if (data.device_serie === 'GV') {
      // command = `AT+GTOUT=${password},${do1},${do2},${do3},${do4},${longOperation},${dosReport},,,${serialId}$`
      command = `AT+GTOUT=${password},${do1},${do2},${do3},,,,${longOperation},${dosReport},,,${serialId}$`
    } else if (data.device_serie === 'GMT') {
      command = `AT+GTOUT=${password},${do1},${do2},,,,,,,,${serialId}$`
    } else if (data.device_serie === 'GV800') {
      command = `AT+GTOUT=${password},${do1},${do2},${do3},${do4},${do5},${longOperation},${dosReport},0,0,0,0,${serialId}$`
    } else {
      command = `AT+GTOUT=${password},${do1},${do2},${do3},${do4},${longOperation},${dosReport},,,${serialId}$`
    }
  } else if (data.instruction === 'clear_mem') {
    if (data.device_serie === 'GV') {
      command = `AT+GTRTO=${password},4,BUF,,,,,${serialId}$`
    } else if (data.device_serie === 'GMT') {
      command = `AT+GTRTO=${password},D,,,,,,${serialId}$`
    } else {
      command = `AT+GTRTO=${password},4,BUF,,,,,${serialId}$`
    }
  } else if (/^set_speed_(on|off)(E)?$/.test(data.instruction)) {
    maxSpeed = data.speed || 100
    state = data.instruction.split('_')[2]
    validity = data.times || 10
    interval = data.interval || 300
    mode = /on(E)?/.test(state) ? 4 : 0
    if (data.device_serie === 'GMT' || password === 'gv55') {
      mode = /on(E)?/.test(state) ? 3 : 0
    }
    command = `AT+GTSPD=${password},${mode},0,${maxSpeed},${validity},${interval},0,0,0,0,,,,,,,,,,,,${serialId}$`
  } else if (data.instruction === 'Custom') {
    command = data.command
  } else if (/^reboot$/.test(data.instruction)) {
    if (password === 'gl533cg#') {
      command = `AT@RTO=${password},3,,,,,,${serialId}$`
    } else {
      command = `AT+GTRTO=${password},3,,,,,,${serialId}$`
    }
  } else if (data.instruction === 'set_driver') {
    const mode = data.mode || 1
    const count = data.count || 1
    const ids = data.driverID
    const reportMode = data.reportMode || 1
    command = `AT+GTIDA=${password},${mode},1,${count},${ids},30,${reportMode},,,,,1,0,0,0,,,,,${serialId}$`
  } else if (data.instruction === 'jamming_detection_configuration') {
    // Jammer configuration
    mode = data.mode || '2' // Modes: 1:JDS, 2:JDR, 0:Disabled
    command = `AT+GTJDC=${password},${mode},25,,5,10,10,,0,0,0,0,,${serialId}$`
  } else if (data.instruction === 'jamming_behavior_settings') {
    mode = data.mode || '1' // Modes: 0:Disable, 1:Enable
    maxSpeed = data.speed || '30'
    command = `AT+GTJBS=${password},${mode},,10,10,60,30,3600,1,${maxSpeed},120,,,,${serialId}$`
  } else if (data.instruction === 'jamming_gps_configuration') {
    mode = data.mode || '1' // Modes: 0:Disable, 1:Enable
    command = `AT+GTGPJ=${password},${mode},15,3,,,,,0,0,0,0,,${serialId}$`
  } else if (/^temp_alarm_(on|off)(E)?$/.test(data.instruction)) {
    // Temperature Alarm
    const _data = data.instruction.split('_')
    state = _data[2]
    mode = /on(E)?/.test(state) ? 3 : 0
    const alarmId = data.alarmId || 0
    const sensorId = data.sensorId || '0000000000000000'
    const index = data.sensor_index || 2
    const sensorType = utils.bleTempHumSensors[data.sensor_type] || '0'
    const minTemp = data.minTemp || 0
    const maxTemp = data.maxTemp || 0
    if (sensorType === '0') {
      command = `AT+GTTMP=${password},${alarmId},${mode},${sensorId},,,${minTemp},${maxTemp},,,2,10,,,0,0,0,0,,,,,${serialId}$`
    } else {
      command = `AT+GTBAS=${password},${index},6,${sensorType},,${sensorId},83F,,2400,,${mode},${minTemp},${maxTemp},2,,,,,,,,0,0,0,0,,,${serialId}$`
    }
  } else if (/^copiloto_temp_alarm_(on|off)(E)?$/.test(data.instruction)) {
    // AT+GTDAT=gv300w,2,,>CMD3005,60,18,0,5,-3<,0,,,,FFFF$
    // Temperature Alarm
    const interval = data.interval || 0
    const minTemp1 = data.minTemp1 || 0
    const maxTemp1 = data.maxTemp1 || 0
    const minTemp2 = data.minTemp2 || 0
    const maxTemp2 = data.maxTemp2 || 0
    command = `AT+GTDAT=${password},2,,>CMD3005,${interval},${maxTemp1},${minTemp1},${maxTemp2},${minTemp2}<,0,,,,${serialId}$`
  } else if (data.instruction === 'read_firmware_version') {
    command = getFirmwareVersionCommand(
      data.protocolVersion,
      password,
      serialId
    )
  } else if (data.instruction === 'get_current_position') {
    // Request current position
    if (password === 'gl533cg#') {
      command = `AT@RTO=${password},1,,,,,,${serialId}$`
    } else {
      command = `AT+GTRTO=${password},1,,,,,,${serialId}$`
    }
  }
  return command
}

module.exports = {
  parse,
  isQueclink,
  isHeartBeat,
  getAckHeartBeat,
  getAck,
  parseCommand,
  getRebootCommand,
  getImei
}
