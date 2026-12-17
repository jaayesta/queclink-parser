'use strict'

const { describe, it } = require('mocha')
const queclink = require('../src')
const utils = require('../src/utils')
const { expect } = require('chai')

describe('queclink-parzer', () => {
  describe('parse', () => {
    it('should return UNKNOWN', () => {
      const raw = Buffer.from(
        '$$B6869444005480041|AA$GPRMC,194329.000,A,3321.6735,S,07030.7640,W,0.00,0.00,090216,,,A*6C|02.1|01.3|01.7|000000000000|20160209194326|13981188|00000000|32D3A03F|0000|0.6376|0100|995F\r\n'
      )
      const data = queclink.parse(raw)
      expect(data.type).to.eql('UNKNOWN')
      expect(data.raw).to.eql(raw.toString())
    })

    it('should return command speed ok data', () => {
      const raw = Buffer.from(
        '+ACK:GTSPD,350302,867844003012625,,0018,20040101000148,0017$'
      )
      const data = queclink.parse(raw)
      expect(data.manufacturer).to.eql('queclink')
      expect(data.device).to.eql('Queclink-COMMAND-OK')
      expect(data.type).to.eql('ok')
      expect(data.command).to.eql('SETOVERSPEEDALARM')
      expect(data.message).to.eql('Alarma configurada: velocidad')
      expect(data.serial).to.eql(24)
      expect(data.counter).to.eql(23)
    })

    it('should return command di ok data', () => {
      const raw = Buffer.from(
        '+ACK:GTOUT,350302,867844003012625,,0018,20040101000148,0017$'
      )
      const data = queclink.parse(raw)
      expect(data.manufacturer).to.eql('queclink')
      expect(data.device).to.eql('Queclink-COMMAND-OK')
      expect(data.type).to.eql('ok')
      expect(data.command).to.eql('SETIOSWITCH')
      expect(data.message).to.eql('Config: salidas digitales')
      expect(data.serial).to.eql(24)
      expect(data.counter).to.eql(23)
    })

    it('should return command clear mem ok data', () => {
      const raw = Buffer.from(
        '+ACK:GTRTO,350401,867844003101634,,RESET,005f,20161102204524,028C$'
      )
      const data = queclink.parse(raw)
      expect(data.manufacturer).to.eql('queclink')
      expect(data.device).to.eql('Queclink-COMMAND-OK')
      expect(data.type).to.eql('ok')
      expect(data.command).to.eql('CLEARBUF')
      expect(data.message).to.eql('Restaurar configuración de fábrica')
      expect(data.serial).to.eql(95)
      expect(data.counter).to.eql(652)
    })

    it('should return command reboot ok data', () => {
      const raw = Buffer.from(
        '+ACK:GTRTO,350401,867844003101634,,REBOOT,0060,20161102204545,028F$'
      )
      const data = queclink.parse(raw)
      expect(data.manufacturer).to.eql('queclink')
      expect(data.device).to.eql('Queclink-COMMAND-OK')
      expect(data.type).to.eql('ok')
      expect(data.command).to.eql('REBOOT')
      expect(data.message).to.eql('Dispositivo Reiniciado')
      expect(data.serial).to.eql(96)
      expect(data.counter).to.eql(655)
    })

    it('should return GV300 data', () => {
      const raw = Buffer.from(
        '+RESP:GTFRI,060100,135790246811220,,,00,1,1,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,12345:12:34,,,80,210100,,,,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.raw).to.eql(raw.toString())
      expect(data.manufacturer).to.eql('queclink')
      expect(data.device).to.eql('Queclink-GV300')
      expect(data.type).to.eql('data')
      expect(data.imei).to.eql('135790246811220')
      expect(data.protocolVersion.raw).to.eql('060100')
      expect(data.protocolVersion.deviceType).to.eql('GV300')
      expect(data.protocolVersion.version).to.eql('1.0')
      expect(data.temperature).to.be.a('null')
      expect(data.history).to.equal(false)
      expect(data.sentTime).to.eql(new Date('2009-02-14T09:32:54.000Z'))
      expect(data.serialId).to.eql(4592)
      expect(data.alarm.type).to.eql('Gps')
      expect(data.loc.type).to.eql('Point')
      expect(data.loc.coordinates).to.eql([121.354335, 31.222073])
      expect(data.speed).to.eql(4.3)
      expect(data.gpsStatus).to.equal(true)
      expect(data.hdop).to.eql(1)
      expect(data.status.raw).to.eql('210100')
      expect(data.status.sos).to.equal(false)
      expect(data.status.input[1]).to.equal(true)
      expect(data.status.input[2]).to.equal(false)
      expect(data.status.input[3]).to.equal(false)
      expect(data.status.input[4]).to.equal(false)
      expect(data.status.output[1]).to.equal(false)
      expect(data.status.output[2]).to.equal(false)
      expect(data.status.output[3]).to.equal(false)
      expect(data.status.charge).to.equal(false)
      expect(data.azimuth).to.eql(92)
      expect(data.altitude).to.eql(70)
      expect(data.datetime).to.eql(new Date('2009-02-14T01:32:54.000Z'))
      expect(data.voltage.battery).to.eql(80)
      expect(data.voltage.inputCharge).to.be.a('null')
      expect(data.voltage.ada).to.be.a('null')
      expect(data.voltage.adb).to.be.a('null')
      expect(data.mcc).to.eql(undefined)
      expect(data.mnc).to.eql({
        country: 'Desconocido',
        mnc: 0,
        operator: 'Desconocido'
      })
      expect(data.lac).to.eql(6360)
      expect(data.cid).to.eql(24897)
      expect(data.odometer).to.eql(2000)
      expect(data.hourmeter).to.eql(12345.209444444445)
    })

    it('should return GV200 data', () => {
      const raw = Buffer.from(
        '+RESP:GTFRI,350302,867844003012625,,12401,10,1,0,0.0,0,816.1,-70.514613,-33.361280,20160811170821,0730,0002,7410,C789,00,0.0,00001:33:08,2788,702,137,08,00,,,20160811180025,07B8$'
      )
      const data = queclink.parse(raw)
      expect(data.raw).to.eql(raw.toString())
      expect(data.manufacturer).to.eql('queclink')
      expect(data.device).to.eql('Queclink-GV200')
      expect(data.type).to.eql('data')
      expect(data.imei).to.eql('867844003012625')
      expect(data.protocolVersion.raw).to.eql('350302')
      expect(data.protocolVersion.deviceType).to.eql('GV200')
      expect(data.protocolVersion.version).to.eql('3.2')
      expect(data.temperature).to.be.a('null')
      expect(data.history).to.equal(false)
      expect(data.sentTime).to.eql(new Date('2016-08-11T18:00:25.000Z'))
      expect(data.serialId).to.eql(1976)
      expect(data.alarm.type).to.eql('Gps')
      expect(data.loc.type).to.eql('Point')
      expect(data.loc.coordinates).to.eql([-70.514613, -33.36128])
      expect(data.speed).to.eql(0)
      expect(data.gpsStatus).to.equal(true)
      expect(data.hdop).to.eql(0)
      expect(data.status.raw).to.eql('0800')
      expect(data.status.sos).to.equal(false)
      expect(data.status.input[1]).to.equal(false)
      expect(data.status.input[2]).to.equal(false)
      expect(data.status.input[3]).to.equal(false)
      expect(data.status.input[4]).to.equal(true)
      expect(data.status.output[1]).to.equal(false)
      expect(data.status.output[2]).to.equal(false)
      expect(data.status.output[3]).to.equal(false)
      expect(data.status.output[4]).to.equal(false)
      expect(data.status.charge).to.equal(true)
      expect(data.azimuth).to.eql(0)
      expect(data.altitude).to.eql(816.1)
      expect(data.datetime).to.eql(new Date('2016-08-11T17:08:21.000Z'))
      expect(data.voltage.battery).to.be.a('null')
      expect(data.voltage.inputCharge).to.eql(12.401)
      expect(data.voltage.ada).to.eql(2.788)
      expect(data.voltage.adb).to.eql(0.702)
      expect(data.voltage.adc).to.eql(0.137)
      expect(data.mcc).to.eql('Chile')
      expect(data.mnc).to.eql({
        country: 'Chile',
        mnc: 2,
        operator: 'Movistar'
      })
      expect(data.lac).to.eql(29712)
      expect(data.cid).to.eql(51081)
      expect(data.odometer).to.eql(0)
      expect(data.hourmeter).to.eql(1.5522222222222222)
    })

    it('should return GMT100 old device data', () => {
      const raw = Buffer.from(
        '+RESP:GTFRI,080100,135790246811220,,,10,2,1,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,0,4.3,92,70.0,121.354335,31.222073,20090101000000,0460,0000,18d8,6141,00,2000.0,12345:12:34,,80,,,,,,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.raw).to.eql(raw.toString())
      expect(data.manufacturer).to.eql('queclink')
      expect(data.device).to.eql('Queclink-GMT100')
      expect(data.type).to.eql('data')
      expect(data.imei).to.eql('135790246811220')
      expect(data.protocolVersion.raw).to.eql('080100')
      expect(data.protocolVersion.deviceType).to.eql('GMT100')
      expect(data.protocolVersion.version).to.eql('1.0')
      expect(data.temperature).to.be.a('null')
      expect(data.history).to.equal(false)
      expect(data.sentTime).to.eql(new Date('2009-02-14T09:32:54.000Z'))
      expect(data.serialId).to.eql(4592)
      expect(data.alarm.type).to.eql('Gps')
      expect(data.loc.type).to.eql('Point')
      expect(data.loc.coordinates).to.eql([121.354335, 31.222073])
      expect(data.speed).to.eql(4.3)
      expect(data.gpsStatus).to.equal(true)
      expect(data.hdop).to.eql(1)
      expect(data.status.raw).to.eql('31.22207320090101000000')
      expect(data.status.sos).to.equal(false)
      expect(data.status.input[1]).to.equal(true)
      expect(data.status.input[2]).to.equal(true)
      expect(data.status.output[1]).to.equal(false)
      expect(data.status.output[2]).to.equal(true)
      expect(data.status.charge).to.equal(false)
      expect(data.azimuth).to.eql(92)
      expect(data.altitude).to.eql(70)
      expect(data.datetime).to.eql(new Date('2009-02-14T01:32:54.000Z'))
      expect(data.voltage.battery).to.eql(121.354335)
      expect(data.voltage.inputCharge).to.be.a('null')
      expect(data.voltage.ada).to.eql(0.092)
      expect(data.mcc).to.eql(undefined)
      expect(data.mnc).to.eql({
        country: 'Desconocido',
        mnc: 0,
        operator: 'Desconocido'
      })
      expect(data.lac).to.eql(6360)
      expect(data.cid).to.eql(24897)
      expect(data.odometer).to.eql(0)
    })

    it('should return GMT100 new device data', () => {
      const raw = Buffer.from(
        '+RESP:GTFRI,3F0202,135790246811220,,,10,2,1,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,0,4.3,92,70.0,121.354335,31.222073,20090101000000,0460,0000,18d8,6141,00,2000.0,12345:12:34,,80,,,,,,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.raw).to.eql(raw.toString())
      expect(data.manufacturer).to.eql('queclink')
      expect(data.device).to.eql('Queclink-GMT100')
      expect(data.type).to.eql('data')
      expect(data.imei).to.eql('135790246811220')
      expect(data.protocolVersion.raw).to.eql('3F0202')
      expect(data.protocolVersion.deviceType).to.eql('GMT100')
      expect(data.protocolVersion.version).to.eql('2.2')
      expect(data.temperature).to.be.a('null')
      expect(data.history).to.equal(false)
      expect(data.sentTime).to.eql(new Date('2009-02-14T09:32:54.000Z'))
      expect(data.serialId).to.eql(4592)
      expect(data.alarm.type).to.eql('Gps')
      expect(data.loc.type).to.eql('Point')
      expect(data.loc.coordinates).to.eql([121.354335, 31.222073])
      expect(data.speed).to.eql(4.3)
      expect(data.gpsStatus).to.equal(true)
      expect(data.hdop).to.eql(1)
      expect(data.status.raw).to.eql('31.22207320090101000000')
      expect(data.status.sos).to.equal(false)
      expect(data.status.input[1]).to.equal(true)
      expect(data.status.input[2]).to.equal(true)
      expect(data.status.output[1]).to.equal(false)
      expect(data.status.output[2]).to.equal(true)
      expect(data.status.charge).to.equal(false)
      expect(data.azimuth).to.eql(92)
      expect(data.altitude).to.eql(70)
      expect(data.datetime).to.eql(new Date('2009-02-14T01:32:54.000Z'))
      expect(data.voltage.battery).to.eql(121.354335)
      expect(data.voltage.inputCharge).to.be.a('null')
      expect(data.voltage.ada).to.eql(0.092)
      expect(data.mcc).to.eql(undefined)
      expect(data.mnc).to.eql({
        country: 'Desconocido',
        mnc: 0,
        operator: 'Desconocido'
      })
      expect(data.lac).to.eql(6360)
      expect(data.cid).to.eql(24897)
      expect(data.odometer).to.eql(0)
    })

    it('should parse a incomplete raw data as UNKNOWN type', () => {
      const raw = Buffer.from(
        '+RESP:GTERI,350502,135790246811220,,00000002,13740,11,1,1,3.3,150,516.8,-70.640961,-33.374944,20210914170'
      )
      const data = queclink.parse(raw)
      expect(data.raw).to.eql(raw.toString())
      expect(data.type).to.eql('UNKNOWN')
    })
  })
  describe('isQueclink', () => {
    it('should return true', () => {
      const raw = Buffer.from(
        '+RESP:GTFRI,350302,867844003012625,,12401,10,1,0,0.0,0,816.1,-70.514613,-33.361280,20160811170821,0730,0002,7410,C789,00,0.0,00001:33:08,2788,702,137,08,00,,,20160811180025,07B8$'
      )
      const data = queclink.isQueclink(raw)
      expect(data).to.equal(true)
    })

    it('should return false', () => {
      const raw = Buffer.from(
        '$$B6869444005480041|AA$GPRMC,194329.000,A,3321.6735,S,07030.7640,W,0.00,0.00,090216,,,A*6C|02.1|01.3|01.7|000000000000|20160209194326|13981188|00000000|32D3A03F|0000|0.6376|0100|995F\r\n'
      )
      const data = queclink.isQueclink(raw)
      expect(data).to.equal(false)
    })
  })

  /*
    Reports carrying an arbitrary binary payload (GTDTT transparent serial data,
    GTSVR) may embed 0x0A/0x0D bytes. The frame is complete (it ends in $) and
    must be detected and parsed, not discarded.
  */
  describe('binary payload with line terminators', () => {
    const binary = Buffer.from([0x02, 0x41, 0x0d, 0x0a, 0x42, 0x03]).toString(
      'binary'
    )

    it('should detect a +RESP with 0x0A/0x0D in the payload', () => {
      const raw = Buffer.from(
        `+RESP:GTDTT,6E0104,867844003012625,,0,1,0,1,${binary},20240115103000,000A$`
      )
      expect(queclink.isQueclink(raw)).to.equal(true)
      expect(queclink.getImei(raw)).to.eql('867844003012625')
    })

    it('should parse GTDTT transparent data with 0x0A/0x0D in the payload', () => {
      const raw = Buffer.from(
        `+RESP:GTDTT,6E0104,867844003012625,,0,1,0,1,${binary},20240115103000,000A$`
      )
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-GV310LAU')
      expect(data.type).to.eql('data')
      expect(data.imei).to.eql('867844003012625')
      expect(data.alarm.type).to.eql('Transparent_Data')
      expect(data.alarm.dataType).to.eql('Binary')
      expect(data.alarm.data).to.eql(binary)
    })

    it('should parse GTSVR with 0x0A/0x0D in the payload', () => {
      const raw = Buffer.from(
        `+RESP:GTSVR,6E0104,867844003012625,NAME${binary}X,0,1,1,0,0.8,0,0,816.1,-70.514613,-33.361280,20160811170821,0730,0002,7410,C789,00,20160811180025,07B8$`
      )
      expect(queclink.isQueclink(raw)).to.equal(true)
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-GV310LAU')
      expect(data.type).to.eql('data')
      expect(data.alarm.type).to.eql('Stolen_Vehicle_Alarm')
      expect(data.loc.coordinates).to.eql([-70.514613, -33.36128])
    })

    it('should parse an +ACK with 0x0A/0x0D in the payload', () => {
      const raw = Buffer.from(
        `+ACK:GTOUT,350302,867844003012625,NAME${binary}X,0018,20040101000148,0017$`
      )
      expect(queclink.isQueclink(raw)).to.equal(true)
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-COMMAND-OK')
      expect(data.type).to.eql('ok')
      expect(data.command).to.eql('SETIOSWITCH')
      expect(data.serial).to.eql(24)
      expect(data.counter).to.eql(23)
    })

    it('should parse a +BUFF with 0x0A/0x0D in the payload as history', () => {
      const raw = Buffer.from(
        `+BUFF:GTDTT,6E0104,867844003012625,,0,1,0,1,${binary},20240115103000,000A$`
      )
      expect(queclink.isQueclink(raw)).to.equal(true)
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-GV310LAU')
      expect(data.type).to.eql('data')
      expect(data.history).to.equal(true)
      expect(data.alarm.type).to.eql('Transparent_Data')
      expect(data.alarm.data).to.eql(binary)
    })

    it('should not detect a truncated +BUFF', () => {
      const raw = Buffer.from('+BUFF:GTFRI,6E0104,8678440030')
      expect(queclink.isQueclink(raw)).to.equal(false)
      expect(queclink.parse(raw).type).to.eql('UNKNOWN')
    })

    it('should not detect a truncated +RESP', () => {
      const raw = Buffer.from(
        `+RESP:GTDTT,6E0104,867844003012625,,0,1,0,1,${binary}`
      )
      expect(queclink.isQueclink(raw)).to.equal(false)
      expect(queclink.parse(raw).type).to.eql('UNKNOWN')
    })
  })

  describe('isHeartBeat', () => {
    it('should return true', () => {
      const raw = Buffer.from(
        '+ACK:GTHBD,350302,867844003012625,,20160811203854,0859$'
      )
      const data = queclink.isHeartBeat(raw)
      expect(data).to.equal(true)
    })

    it('should return false', () => {
      const raw = Buffer.from(
        '+RESP:GTFRI,350302,867844003012625,,12401,10,1,0,0.0,0,816.1,-70.514613,-33.361280,20160811170821,0730,0002,7410,C789,00,0.0,00001:33:08,2788,702,137,08,00,,,20160811180025,07B8$'
      )
      const data = queclink.isHeartBeat(raw)
      expect(data).to.equal(false)
    })
  })

  describe('getAckHeartBeat', () => {
    it('should return raw ACK', () => {
      const protocolVersion = '350302'
      const count = 32
      const raw = queclink.getAckHeartBeat(protocolVersion, count)
      expect(raw).to.eql('+SACK:GTHBD,350302,32$')
    })
  })

  describe('getAck', () => {
    it('should return raw ACK', () => {
      const serial = 54525
      const raw = queclink.getAck(serial)
      expect(raw).to.eql('+SACK:D4FD$')
    })
  })

  describe('getRebootCommand', () => {
    it('should return raw REBOOT', () => {
      const password = '000000'
      const serial = 32
      const raw = queclink.getRebootCommand(password, serial)
      expect(raw).to.eql('AT+GTRTO=000000,3,,,,,,32$')
    })
  })

  describe('parseCommand', () => {
    describe('read_firmware_version', () => {
      const read = protocolVersion =>
        queclink.parseCommand({
          instruction: 'read_firmware_version',
          protocolVersion,
          password: 'pwd123',
          serial: 4112
        })
      it('should read the ATI of GV310LAU', () => {
        expect(read('6E0E00')).to.eql('AT+GTRTO=pwd123,1C,001C1331,0,,,,1010$')
      })
      it('should read the ATI of GV58LAU', () => {
        expect(read('8020040B02')).to.eql(
          'AT+GTRTO=pwd123,1C,001C1031,0,,,,1010$'
        )
      })
      it('should read the ATI of GV30CAU with both headers', () => {
        for (const header of ['8020210302', '80201C0200']) {
          expect(read(header)).to.eql('AT+GTRTO=pwd123,1C,00181001,0,,,,1010$')
        }
      })
      it('should read the ATI of GV75CG', () => {
        expect(read('8020140704')).to.eql(
          'AT+GTRTO=pwd123,1C,00181031,0,,,,1010$'
        )
      })
      it('should read the ATI of GV57CG', () => {
        expect(read('8020060402')).to.eql(
          'AT+GTRTO=pwd123,1C,00181001,0,,,,1010$'
        )
      })
      it('should read the version of GV300W with GTRTO 8', () => {
        expect(read('271102')).to.eql('AT+GTRTO=pwd123,8,,,,,,1010$')
      })
      it('should read the version of GV75W with GTRTO 8', () => {
        expect(read('410800')).to.eql('AT+GTRTO=pwd123,8,,,,,,1010$')
      })
      it('should give an empty command for models without a defined read', () => {
        expect(read('740100')).to.eql('') // GV350CEU
        expect(read('C3010100')).to.eql('') // GL533CG
      })
      it('should give an empty command for an unknown or missing header', () => {
        expect(read('FF0100')).to.eql('')
        expect(read('')).to.eql('')
        expect(read(undefined)).to.eql('')
        expect(read({ raw: '6E0E00' })).to.eql('')
      })
    })
    it('should return raw di on command GV serie', () => {
      const data = {
        password: '101010',
        serial: 4112,
        instruction: '2_on',
        device_serie: 'GV',
        previousOutput: {
          1: true,
          2: false,
          3: false,
          4: true
        }
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql('AT+GTOUT=101010,1,0,0,1,0,0,0,0,0,,,,,0,,,1010$')
    })
    it('should return raw di 1 on command GMT serie', () => {
      const data = {
        password: '101010',
        serial: 4112,
        instruction: '1_on',
        device_serie: 'GMT',
        previousOutput: {
          1: false,
          2: false,
          3: false,
          4: false
        }
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql('AT+GTOUT=101010,1,0,0,0,0,0,,,,,,,,1010$')
    })
    it('should return raw di 2 on command GMT serie', () => {
      const data = {
        password: '101010',
        serial: 4112,
        instruction: '2_on',
        device_serie: 'GMT',
        previousOutput: {
          1: false,
          2: false,
          3: false,
          4: false
        }
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql('AT+GTOUT=101010,0,0,0,1,0,0,,,,,,,,1010$')
    })
    it('should return raw di 2 on command GMT serie with di1 previos on', () => {
      const data = {
        password: '101010',
        serial: 4112,
        instruction: '2_on',
        device_serie: 'GMT',
        previousOutput: {
          1: true,
          2: false,
          3: false,
          4: false
        }
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql('AT+GTOUT=101010,1,0,0,1,0,0,,,,,,,,1010$')
    })

    it('should return raw di off command GV serie', () => {
      const data = {
        password: '101010',
        serial: 4112,
        instruction: '2_off',
        device_serie: 'GV',
        previousOutput: {
          1: true,
          2: false,
          3: false,
          4: true
        }
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql('AT+GTOUT=101010,1,0,0,0,0,0,0,0,0,,,,,0,,,1010$')
    })
    it('should return raw di off command GMT serie', () => {
      const data = {
        password: '101010',
        serial: 4112,
        instruction: '1_off',
        device_serie: 'GMT',
        previousOutput: {
          1: true,
          2: false,
          3: false,
          4: true
        }
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql('AT+GTOUT=101010,0,0,0,0,0,0,,,,,,,,1010$')
    })

    it('should return raw di on with duration command', () => {
      const data = {
        password: '101010',
        serial: 4112,
        instruction: '2_on',
        previousOutput: {
          1: false,
          2: true,
          3: false,
          4: false
        },
        previousDuration: {
          1: 0,
          2: 15,
          3: 0,
          4: 0
        },
        previousToggle: {
          1: 0,
          2: 1,
          3: 0,
          4: 0
        }
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql('AT+GTOUT=101010,0,0,0,1,15,1,0,0,0,0,0,0,,0,,,1010$')
    })

    it('should return raw clear mem command GV serie', () => {
      const data = {
        password: '202020',
        serial: 8224,
        instruction: 'clear_mem',
        device_serie: 'GV'
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql('AT+GTRTO=202020,4,BUF,,,,,2020$')
    })
    it('should return raw clear mem command GMT serie', () => {
      const data = {
        password: '202020',
        serial: 8224,
        instruction: 'clear_mem',
        device_serie: 'GMT'
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql('AT+GTRTO=202020,D,,,,,,2020$')
    })

    it('should return raw set speed on command GV serie', () => {
      const data = {
        password: '303030',
        serial: 12336,
        instruction: 'set_speed_on',
        speed: 150,
        times: 10,
        interval: 300,
        device_serie: 'GV'
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql(
        'AT+GTSPD=303030,4,0,150,10,300,0,0,0,0,,,,,,,,,,,,3030$'
      )
    })
    it('should return raw set speed on command GMT serie', () => {
      const data = {
        password: '303030',
        serial: 12336,
        instruction: 'set_speed_on',
        speed: 150,
        times: 10,
        interval: 300,
        device_serie: 'GMT'
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql(
        'AT+GTSPD=303030,3,0,150,10,300,0,0,0,0,,,,,,,,,,,,3030$'
      )
    })
    it('should return raw set speed on command gv55', () => {
      const data = {
        password: 'gv55',
        serial: 12336,
        instruction: 'set_speed_on',
        speed: 150,
        times: 10,
        interval: 300,
        device_serie: 'GV'
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql(
        'AT+GTSPD=gv55,3,0,150,10,300,0,0,0,0,,,,,,,,,,,,3030$'
      )
    })

    it('should return raw set speed off command GV serie', () => {
      const data = {
        password: '303030',
        serial: 12336,
        instruction: 'set_speed_off',
        speed: 150,
        times: 10,
        interval: 300,
        device_serie: 'GV'
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql(
        'AT+GTSPD=303030,0,0,150,10,300,0,0,0,0,,,,,,,,,,,,3030$'
      )
    })
    it('should return raw set temp alarm on command', () => {
      const data = {
        password: '303030',
        serial: 12336,
        instruction: 'temp_alarm_on',
        sensorId: '28FF96B5A2150187',
        alarmId: 0,
        minTemp: -30,
        maxTemp: -20
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql(
        'AT+GTTMP=303030,0,3,28FF96B5A2150187,,,-30,-20,,,2,10,,,0,0,0,0,,,,,3030$'
      )
    })
    it('should return raw set temp alarm off command', () => {
      const data = {
        password: '303030',
        serial: 12336,
        instruction: 'temp_alarm_off',
        sensorId: '28FF96B5A2150187',
        alarmId: 0,
        minTemp: -30,
        maxTemp: -20
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql(
        'AT+GTTMP=303030,0,0,28FF96B5A2150187,,,-30,-20,,,2,10,,,0,0,0,0,,,,,3030$'
      )
    })
    it('should return raw set speed off command GMT serie', () => {
      const data = {
        password: '303030',
        serial: 12336,
        instruction: 'set_speed_off',
        speed: 150,
        times: 10,
        interval: 300,
        device_serie: 'GMT'
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql(
        'AT+GTSPD=303030,0,0,150,10,300,0,0,0,0,,,,,,,,,,,,3030$'
      )
    })

    it('should return raw custom command', () => {
      const data = {
        instruction: 'Custom',
        command: 'AT+GTSPD=303030,0,0,150,10,300,1,1,0,0,,,,,,,,,,,,3030$'
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql(
        'AT+GTSPD=303030,0,0,150,10,300,1,1,0,0,,,,,,,,,,,,3030$'
      )
    })

    it('should return raw custom command', () => {
      const data = {
        password: '404040',
        serial: 16448,
        instruction: 'reboot'
      }
      const raw = queclink.parseCommand(data)
      expect(raw).to.eql('AT+GTRTO=404040,3,,,,,,4040$')
    })
  })

  describe('getImei', () => {
    it('should return null imei', () => {
      const raw = Buffer.from(
        '$$B6869444005480041|AA$GPRMC,194329.000,A,3321.6735,S,07030.7640,W,0.00,0.00,090216,,,A*6C|02.1|01.3|01.7|000000000000|20160209194326|13981188|00000000|32D3A03F|0000|0.6376|0100|995F\r\n'
      )
      const imei = queclink.getImei(raw)
      expect(imei).to.be.a('null')
    })

    it('should return valid imei', () => {
      const raw = Buffer.from(
        '+ACK:GTSPD,350302,867844003012625,,0018,20040101000148,0017$'
      )
      const imei = queclink.getImei(raw)
      expect(imei).to.eq('867844003012625')
    })
  })

  describe('alarms', () => {
    it('should return GTDIS alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTDIS,060100,135790246811220,,,20,1,1,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('DI')
      expect(data.alarm.number).to.eq(2)
      expect(data.alarm.status).to.equal(false)
      expect(data.alarm.message).to.eq('Entrada digital 2 desactivada')
    })
    it('should return GTTOW alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTTOW,060100,135790246811220,,,10,1,1,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Towing')
      expect(data.alarm.message).to.eq('Vehículo remolcado')
    })
    it('should return GTSOS alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTSOS,060100,135790246811220,,,00,1,1,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('SOS_Button')
      expect(data.alarm.message).to.eq('Botón SOS presionado')
    })
    it('should return GTSPD alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTSPD,060100,135790246811220,,,00,1,1,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Over_Speed')
      expect(data.alarm.status).to.equal(true)
      expect(data.alarm.message).to.eq('Exceso de Velocidad')
    })
    it('should return GTIGL alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTIGL,060100,135790246811220,,,00,1,1,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('DI')
      expect(data.alarm.number).to.eq(1)
      expect(data.alarm.status).to.equal(true)
      expect(data.alarm.message).to.eq('Entrada digital 1 activada')
    })
    it('should return GTIGF alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTIGF,060100,135790246811220,,1200,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,12345:12:34,2000.0,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('DI')
      expect(data.alarm.number).to.eq(1)
      expect(data.alarm.status).to.equal(false)
      expect(data.alarm.message).to.eq('Entrada digital 1 desactivada')
    })
    it('should return GTPNA alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTPNA,060100,135790246811220,,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Power')
      expect(data.alarm.status).to.equal(true)
      expect(data.alarm.message).to.eq('Dispositivo Encendido')
    })
    it('should return GTPFA alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTPFA,060100,135790246811220,,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Power')
      expect(data.alarm.status).to.equal(false)
      expect(data.alarm.message).to.eq('Dispositivo Apagado')
    })
    it('should return GTMPN alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTMPN,060100,135790246811220,,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Charge')
      expect(data.alarm.status).to.equal(true)
      expect(data.alarm.message).to.eq('Conectado a la fuente de poder')
    })
    it('should return GTMPF alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTMPF,060100,135790246811220,,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Charge')
      expect(data.alarm.status).to.equal(false)
      expect(data.alarm.message).to.eq('Desconectado de la fuente de poder')
    })
    it('should return GTSTC alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTSTC,060100,135790246811220,,,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Charging')
      expect(data.alarm.status).to.equal(false)
      expect(data.alarm.message).to.eq('Se dejo de cargar batería')
    })
    it('should return GTBPL alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTBPL,060100,135790246811220,,3.53,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Low_Battery')
      expect(data.alarm.message).to.eq('Batería baja')
    })
    it('should return GTIDN alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTIDN,060100,135790246811220,,,,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Idling')
      expect(data.alarm.status).to.equal(true)
      expect(data.alarm.message).to.eq('Vehículo en Ralenti')
    })
    it('should return GTIDF alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTIDF,060100,135790246811220,,22,300,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Idling')
      expect(data.alarm.status).to.equal(false)
      expect(data.alarm.message).to.eq('Vehículo fuera de Ralenti')
    })
    it('should return GTJDS alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTJDS,040408,135790246811220,,2,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Jamming')
      expect(data.alarm.status).to.equal(true)
      expect(data.alarm.message).to.eq('Vehículo Jammeado')
    })
    it('should return GTJDR alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTJDR,040408,135790246811220,,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Jamming')
      expect(data.alarm.status).to.equal(true)
      expect(data.alarm.message).to.eq('Jamming detectado')
    })
    it('should return GTEPS alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTEPS,060100,135790246811220,,13500,00,1,1,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('External_Low_battery')
      expect(data.alarm.message).to.eq('Batería de Fuente de Poder Baja')
    })
    it('should return GTMAI alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTMAI,040100,135790246811220,,1980,11,1,1,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('AI')
      expect(data.alarm.number).to.eq(1)
      expect(data.alarm.status).to.equal(false)
    })
    it('should return GTAIS alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTAIS,040100,135790246811220,,13500,00,1,1,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('AI')
      expect(data.alarm.number).to.eq(0)
      // Report Type 0 = fuera del rango predefinido
      expect(data.alarm.status).to.equal(true)
    })
    it('should return GTANT alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTANT,040100,135790246811220,,0,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('GPS_Antena')
      expect(data.alarm.status).to.equal(true)
      expect(data.alarm.message).to.eq('Antena GPS conectada')
    })
    // it('should return GTSTR alarm', () => {
    //   const raw = Buffer.from(
    //     '+RESP:GTSTR,060100,135790246811220,,,,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,20090214093254,11F0$'
    //   )
    //   const data = queclink.parse(raw)
    //   expect(data.alarm.type).to.eq('Vehicle_Start_Status')
    //   expect(data.alarm.status).to.equal(true)
    //   expect(data.alarm.message).to.eq('Partida de vehículo iniciada')
    // })
    it('should return GTLSP alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTLSP,060100,135790246811220,,,,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Vehicle_Start_Status')
      expect(data.alarm.status).to.equal(false)
      expect(data.alarm.message).to.eq('Detención extendida detectada')
    })
    it('should return GTSTP alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTSTP,060100,135790246811220,,,,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Vehicle_Start_Status')
      expect(data.alarm.status).to.equal(false)
      expect(data.alarm.message).to.eq('Vehículo detenido')
    })
    it('should return GTRMD alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTRMD,060228,862170011507322,,1,0,0.0,0,83.9,117.201281,31.833017,20130917071326,0460,0000,5678,2079,00,20130917071330,00A4$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Roaming')
      expect(data.alarm.status).to.equal(true)
      expect(data.alarm.message).to.eq('Roaming conocido activado')
    })
    it('should return GTSTT alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTSTT,060100,135790246811220,,16,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Motion_State_Changed')
      expect(data.alarm.message).to.eq('Movimiento de dispositivo detectado')
    })
    it('should return GTPDP alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTPDP,060100,135790246811220,,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('GPRS_Connection_Established')
      expect(data.alarm.message).to.eq('Conexión GPRS establecida')
    })
    it('should return GTGSS alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTGSS,060100,135790246811220,,1,9,11,,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Gps_Status')
      expect(data.alarm.status).to.equal(true)
      expect(data.alarm.message).to.eq('Señal GPS recuperada')
    })
    it('should return GTGSS alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTGSS,060100,135790246811220,,0,9,11,,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Gps_Status')
      expect(data.alarm.status).to.equal(false)
      expect(data.alarm.message).to.eq('Sin señal GPS')
    })
    it('should return GTTMP alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTTMP,04040B,862170013467608,NMX_Beta,,0,31,1,0,0.4,0,2.2,121.390957,31.164567,20130115083120,0460,0000,1877,0873,00,0.0,00000:00:00,2791,2639,2691,09,09,,,,28967B41040000F1,,25,20130115163122,01AA$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Outside_Temperature')
      expect(data.alarm.number).to.eq(3)
      expect(data.alarm.status).to.equal(false)
      expect(data.alarm.message).to.eq(
        'Regreso a temperatura dentro de rango (25°C)'
      )
    })
    it('should return GTFLA alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTFLA,040408,135790246811220,,2,92,70,0,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Unusual_Fuel_Consumption')
      expect(data.alarm.status).to.eq(22)
      expect(data.alarm.message).to.eq('Combustible reducido en 22%')
    })
    it('should return GTIDA alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTIDA,06020A,862170013895931,,,D2C4FBC5,1,1,1,0.8,0,22.2,117.198630,31.845229,20120802121626,0460,0000,5663,2BB9,00,0.0,,,,,20120802121627,008E$'
      )
      const data = queclink.parse(raw)
      expect(data.alarm.type).to.eq('Driver_Identification')
      expect(data.alarm.driverID).to.eq('D2C4FBC5')
      expect(data.alarm.status).to.equal(true)
      expect(data.alarm.message).to.eq('Conductor identificado autorizado')
    })

    it('should return UNKNOWN if strange GV200 data', () => {
      const raw = Buffer.from(
        '+RESP:GTFRI,350302,867844003012625,,12401,10,1,0,0.0,0,816.1,-70.514613,-33.361280,20160811170821,0730,0002,7410,C789,00,0.0,00001:33:08,2788,702,137B8$'
      )
      const data = queclink.parse(raw)
      expect(data.raw).to.eql(raw.toString())
      expect(data.type).to.eql('UNKNOWN')
    })

    it('should return a date', () => {
      const date = utils.parseDate('20160811170821')
      expect(date).to.eql(new Date('2016-08-11T17:08:21+00:00'))
    })
  })

  describe('config reports (GTALC/GTALM/GTALS)', () => {
    it('should return config name on GV75W GTALM', () => {
      const raw =
        '+RESP:GTALM,410700,864802032772547,,5,1,IDA,0,1,50,,,20260924173920,A8E3$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV75W')
      expect(data.alarm.type).to.eql('GTALM')
      expect(data.alarm.status).to.eql('IDA')
      expect(data.alarm.message).to.eql(raw.slice(0, -1))
    })

    it('should return config name on GV310LAU GTALM', () => {
      const raw =
        '+RESP:GTALM,6E0E00,868589060797530,,,1,1,IDA,0,1,25,,,20260924173920,A8E3$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV310LAU')
      expect(data.alarm.type).to.eql('GTALM')
      expect(data.alarm.status).to.eql('IDA')
      expect(data.alarm.message).to.eql(raw.slice(0, -1))
    })

    it('should return config name on GV75W GTALC', () => {
      const raw =
        '+RESP:GTALC,410605,864802032651246,,80000000,1,1,IDA,2,1,50,,,20230131150051,A8E3$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV75W')
      expect(data.alarm.type).to.eql('GTALC')
      expect(data.alarm.status).to.eql('IDA')
      expect(data.alarm.message).to.eql(raw.slice(0, -1))
    })

    it('should return config name on GTALS', () => {
      const raw =
        '+RESP:GTALS,410700,864802032772547,,FRI,1,1,,,,30,30,,,,,,,,,0,20260924173920,A8E4$'
      const alarm = utils.getAlarm('GTALS', raw)
      expect(alarm.type).to.eql('GTALS')
      expect(alarm.status).to.eql('FRI')
      expect(alarm.message).to.eql(raw)
    })

    it('should ignore a device name that looks like a config name', () => {
      const raw =
        '+RESP:GTALM,410700,864802032772547,ABC,5,1,FRI,0,1,50,,,20260924173920,A8E3$'
      expect(utils.getAlarm('GTALM', raw).status).to.eql('FRI')
    })

    it('should not throw without report', () => {
      const alarm = utils.getAlarm('GTALM', null)
      expect(alarm.type).to.eql('GTALM')
      expect(alarm.status).to.eql(undefined)
    })
  })

  describe('robustness', () => {
    it('should not throw on GTHBE without max acceleration', () => {
      const alarm = utils.getAlarm('GTHBE', '01', [null, '1.5'])
      expect(alarm.magnitude).to.eql(null)
      expect(alarm.xyz).to.eql({ x: null, y: null, z: null })
      expect(alarm.message).to.eql('Aceleración Brusca durante 1.5 segundos')
    })

    it('should not throw on unknown BLE accessory model', () => {
      const devices = utils.getBleData(
        ['1', '01', '3', '0', '', '0002', 'AABBCCDDEEFF'],
        0
      )
      expect(devices[0].model).to.eql(null)
      expect(devices[0].mac).to.eql('AABBCCDDEEFF')
    })

    it('should return null lac/cid when GTGSM cell is FFFF', () => {
      const cells = '0730,0001,FFFF,FFFF,20,,'.repeat(6)
      for (const protocol of ['6E0104', '802004']) {
        const raw = `+RESP:GTGSM,${protocol},867844003012625,FRI,${cells}0730,0001,18D8,6141,30,,20240101120001,0001$`
        const data = queclink.parse(Buffer.from(raw))
        expect(data.neighborCells[0].lac).to.eql(null)
        expect(data.neighborCells[0].cid).to.eql(null)
        expect(data.lac).to.eql(6360)
        expect(data.cid).to.eql(24897)
      }
    })

    it('should keep GTCLT VIN and registration number as strings', () => {
      const fields = Array(74).fill('')
      fields[0] = '+RESP:GTCLT'
      fields[1] = '6E0104'
      fields[2] = '867844003012625'
      fields[11] = '9BWZZZ377VT004251'
      fields[53] = 'ABCD12'
      '0.8,0,0,816.1,-70.514613,-33.361280,20160811170821,0730,0002,7410,C789'
        .split(',')
        .forEach((x, i) => (fields[60 + i] = x))
      fields[71] = '00'
      fields[72] = '20160811180025'
      fields[73] = '07B8$'
      const data = queclink.parse(Buffer.from(fields.join(',')))
      expect(data.can.vin).to.eql('9BWZZZ377VT004251')
      expect(data.can.canExpanded.registrationNumber).to.eql('ABCD12')
    })
  })

  describe('BLE relay (GTBAA 15)', () => {
    it('should return connection error when relay was not reached', () => {
      const raw =
        '+RESP:GTBAA,6E0C03,868589060699249,,00,13,0,15,4007,,780541484175,0,1,0,1,0.0,262,2209.4,-68.982641,-22.461280,20260901022135,0730,0001,0835,00896703,01,12,20260901022137,1F11$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm.type).to.eql('Relay_BLE')
      expect(data.alarm.configResult).to.eql('Error connecting')
      expect(data.alarm.status).to.eql(false)
      expect(data.alarm.message).to.eql('Relay bluetooth: error de conexión')
    })

    it('should return relay state when command succeeded', () => {
      const raw =
        '+RESP:GTBAA,6E0C03,868589060699249,,00,13,0,15,4007,,78054154CE1F,1,0,1,1,0.0,262,2209.4,-68.982641,-22.461280,20260901172829,0730,0001,0835,00896703,01,12,20260901172831,1F12$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm.configResult).to.eql('Success')
      expect(data.alarm.status).to.eql(true)
      expect(data.alarm.message).to.eql('Relay bluetooth activado')
    })
  })

  describe('BLE low battery (GTBAA 00)', () => {
    it('should return the accessory voltage on GV310LAU', () => {
      const raw =
        '+RESP:GTBAA,6E0E00,868589061021807,,FF,3,0,00,000A,7805413BD305,2444,1,0.0,340,470.8,-70.770393,-33.475783,20261021000330,0730,0001,333F,003D0711,01,12,20261021000331,ED9B$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm.type).to.eql('Bluetooth_Low_Battery')
      expect(data.alarm.number).to.eql(null)
      expect(data.alarm.deviceID).to.eql('7805413BD305')
      expect(data.alarm.accessory).to.eql('Bluetooth beacon accessory')
      expect(data.alarm.voltage).to.eql(2.444)
      expect(data.alarm.message).to.eql('Accesorio con batería baja (2.444 V)')
      expect(data.loc.coordinates).to.eql([-70.770393, -33.475783])
    })

    it('should keep the AT+GTBAS index of the accessory', () => {
      const raw =
        '+RESP:GTBAA,6E0E00,868589061021807,,02,6,0,00,000A,7805413BD305,2900,1,0.0,340,470.8,-70.770393,-33.475783,20261021000330,0730,0001,333F,003D0711,01,12,20261021000331,ED9C$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm.number).to.eql(2)
      expect(data.alarm.accessory).to.eql('Beacon Multi-Functional Sensor')
      expect(data.alarm.voltage).to.eql(2.9)
    })
  })

  describe('crash detection (GTCRA and its packets)', () => {
    const samples = '000100010055fffffff10052'
    const expectSamples = data =>
      expect(data.crash.samples).to.eql([
        { x: 1, y: 1, z: 85 },
        { x: -1, y: -15, z: 82 }
      ])

    it('should parse GTCRA with crash counter on GV310LAU', () => {
      const raw =
        '+RESP:GTCRA,6E0E00,866775051514750,GV310LAU,08,3,0.0,0,2.1,117.129271,31.839842,20220906121042,0460,0000,550B,30A5,05,1,220100,20220906121043,0057$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm.type).to.eql('Crash')
      expect(data.alarm.counter).to.eql(8)
      expect(data.loc.coordinates).to.eql([117.129271, 31.839842])
    })

    it('should parse GTCRA without crash counter on GV75W', () => {
      const raw =
        '+RESP:GTCRA,410101,863835020303983,,0,2.1,345,72.5,117.201503,31.833105,20160702123654,0460,0000,5678,2079,00,20160702123655,1237$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm.type).to.eql('Crash')
      expect(data.alarm.counter).to.eql(null)
      expect(data.speed).to.eql(2.1)
      expect(data.loc.coordinates).to.eql([117.201503, 31.833105])
      expect(data.datetime).to.eql(new Date('2016-07-02T12:36:54.000Z'))
    })

    it('should parse GTCRA with crash counter on GV300W', () => {
      const raw =
        '+BUFF:GTCRA,278615,867162029766763,gv300w,B4,0,0.0,179,521.0,-70.688512,-33.432842,20260904163955,0730,0002,F303,F03437,00,20260904163957,A4B7$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm.counter).to.eql(180)
      expect(data.loc.coordinates).to.eql([-70.688512, -33.432842])
    })

    it('should decode GTCRD samples and crash direction', () => {
      const raw = `+BUFF:GTCRD,278615,867162029766763,gv300w,B8,21,5,1,${samples},20260905170726,ACA1$`
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm.type).to.eql('Crash_Acceleration')
      expect(data.alarm.counter).to.eql(184)
      expect(data.alarm.before).to.eql(false)
      expect(data.crash.direction).to.eql({ x: null, y: null, z: '+' })
      expect(data.crash.totalFrames).to.eql(5)
      expect(data.crash.frame).to.eql(1)
      expect(data.datetime).to.eql(new Date('2026-09-05T17:07:26.000Z'))
      expectSamples(data)
    })

    it('should decode GTCRD without crash counter on GV75W', () => {
      const raw = `+RESP:GTCRD,410101,359231038715676,,1,3,3,${samples},20160330115736,005A$`
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm.counter).to.eql(null)
      expect(data.alarm.before).to.eql(false)
      expect(data.crash.frame).to.eql(3)
      expectSamples(data)
    })

    it('should decode GTCRD on GV30CAU', () => {
      const raw = `+RESP:GTCRD,80201C0200,862170013895931,,0A,2B,3,2,${samples},20260102030405,0010$`
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV30CAU')
      expect(data.alarm.counter).to.eql(10)
      expect(data.crash.direction).to.eql({ x: '+', y: '+', z: '+' })
    })

    it('should decode GTACC samples', () => {
      const raw = `+RESP:GTACC,6E0E00,864292043426376,GV310LAU,${samples},,,,20200623030020,863C$`
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm.type).to.eql('Acceleration_Data')
      expectSamples(data)
    })

    it('should use the GTCRG point closest to the crash', () => {
      const raw =
        '+RESP:GTCRG,6E0E00,135790246811220,GV310LAU,0,2,1,1,19.1,165,54.8,121.390739,31.164275,20160202060648,2,1,24.8,176,51.3,121.390733,31.164220,20160202060649,20160202060658,01A8$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm.type).to.eql('Crash_Information')
      expect(data.alarm.before).to.eql(true)
      expect(data.gnssData).to.have.lengthOf(2)
      expect(data.loc.coordinates).to.eql([121.390733, 31.16422])
      expect(data.speed).to.eql(24.8)
    })

    it('should parse GTCRG on GV58LAU', () => {
      const raw =
        '+RESP:GTCRG,8020040B02,862170013895931,,1,1,1,0,10.0,90,500.0,-70.6,-33.4,20260102030400,20260102030405,0011$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV58LAU')
      expect(data.alarm.before).to.eql(false)
      expect(data.loc.coordinates).to.eql([-70.6, -33.4])
    })

    it('should parse GTCRE position and accelerations', () => {
      const raw =
        '+RESP:GTCRE,6E0E00,865084030478505,GV310LAU,,0,2,0,0.0,350,46.2,117.129174,31.839210,20230408100222,0460,0000,550B,B969,01,1,220100,000AFFDE004D,0001FFF00043,37,0.0,20230408180223,002C$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm.type).to.eql('Crash_End')
      expect(data.loc.coordinates).to.eql([117.129174, 31.83921])
      expect(data.azimuth).to.eql(350)
      expect(data.datetime).to.eql(new Date('2023-04-08T10:02:22.000Z'))
      expect(data.crash.maxAcceleration).to.eql({ x: 10, y: -34, z: 77 })
      expect(data.crash.stableAcceleration).to.eql({ x: 1, y: -16, z: 67 })
      expect(data.odometer).to.eql(0)
    })
  })

  describe('firmware update status (GTUPD / GTEUD)', () => {
    it('should parse GTUPD install success on GV58LAU', () => {
      const raw =
        '+RESP:GTUPD,8020040803,866775051515021,gv58lau,301,,20221101172249,EEA9$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV58LAU')
      expect(data.raw).to.eql(raw)
      expect(data.history).to.eql(false)
      expect(data.alarm).to.eql({
        type: 'GTUPD',
        code: '301',
        stage: 3,
        updateType: 0,
        result: 1,
        downloadTimes: null,
        identifier: null,
        message: 'Firmware actualizado correctamente'
      })
      expect(data.loc).to.eql(null)
      expect(data.datetime).to.eql(new Date('2022-11-01T17:22:49Z'))
      expect(data.serialId).to.eql(0xeea9)
    })

    it('should parse GTUPD download with download times on GV310LAU', () => {
      const raw =
        '+BUFF:GTUPD,6E1203,135790246811220,GV310LAU,212,3,20090101000000,11F0$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV310LAU')
      expect(data.history).to.eql(true)
      expect(data.alarm.type).to.eql('GTUPD')
      expect(data.alarm.stage).to.eql(2)
      expect(data.alarm.updateType).to.eql(1)
      expect(data.alarm.result).to.eql(2)
      expect(data.alarm.downloadTimes).to.eql(3)
      expect(data.alarm.message).to.eql('Falló la descarga del firmware (MCU)')
    })

    it('should parse GTEUD keeping the identifier leading zeros on GV58LAU', () => {
      const raw =
        '+RESP:GTEUD,8020040803,866314060268081,GV58LAU,102,,000004D2,,,,,20250320091026,0593$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV58LAU')
      expect(data.alarm).to.eql({
        type: 'GTEUD',
        code: '102',
        stage: 1,
        updateType: 0,
        result: 2,
        downloadTimes: null,
        identifier: '000004D2',
        message:
          'Actualización de firmware cancelada por el servidor o URL incorrecta'
      })
      expect(data.datetime).to.eql(new Date('2025-03-20T09:10:26Z'))
    })

    it('should parse GTEUD serial mismatch on GV57CG', () => {
      const raw =
        '+RESP:GTEUD,8020060402,135790246811220,GV57CG,304,,00000000,,,,,20090101000000,11F0$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV57CG')
      expect(data.alarm.code).to.eql('304')
      expect(data.alarm.identifier).to.eql('00000000')
      expect(data.alarm.message).to.eql(
        'Falló la actualización del firmware: el número de serie no coincide'
      )
    })

    it('should parse GTEUD download start on GV30CAU', () => {
      const raw =
        '+RESP:GTEUD,8020210302,866314060268081,GV30CAU,200,1,0000ABCD,,,,,20261203120000,0001$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV30CAU')
      expect(data.alarm.type).to.eql('GTEUD')
      expect(data.alarm.downloadTimes).to.eql(1)
      expect(data.alarm.identifier).to.eql('0000ABCD')
      expect(data.alarm.message).to.eql('Comenzó la descarga del firmware')
    })

    it('should keep an unknown code as sent', () => {
      const raw =
        '+RESP:GTUPD,8020040803,866775051515021,GV58LAU,309,,20221101172249,EEA9$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm.code).to.eql('309')
      expect(data.alarm.message).to.eql(
        'Estado de actualización de firmware: código 309'
      )
    })

    it('should parse the +ACK:GTUPD with its serial', () => {
      const raw =
        '+ACK:GTUPD,8020040803,866775051515021,GV58LAU,0001,20221101172249,EEA9$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.type).to.eql('ok')
      expect(data.rawCommand).to.eql('GTUPD')
      expect(data.serial).to.eql(1)
      expect(data.message).to.eql('Actualización de firmware')
    })
  })

  describe('CAN100 update and version (GTCFU / GTCVN)', () => {
    it('should parse GTCFU upgrade success with new version on GV310LAU', () => {
      const raw =
        '+RESP:GTCFU,6E1203,862170011507322,GV310LAU,301,2.2.3b,20140723021417,0014$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV310LAU')
      expect(data.history).to.eql(false)
      expect(data.alarm).to.eql({
        type: 'GTCFU',
        code: '301',
        stage: 3,
        updateType: 0,
        result: 1,
        message: 'CAN100 actualizado correctamente (firmware)',
        newVersion: '2.2.3b'
      })
      expect(data.loc).to.eql(null)
      expect(data.datetime).to.eql(new Date('2014-07-23T02:14:17Z'))
    })

    it('should parse GTCFU with GTCFU texts, not GTUPD ones, on GV58LAU', () => {
      const raw =
        '+BUFF:GTCFU,8020040803,866314060873492,GV58LAU,114,,20250317032357,0097$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV58LAU')
      expect(data.history).to.eql(true)
      expect(data.alarm.code).to.eql('114')
      expect(data.alarm.updateType).to.eql(1)
      expect(data.alarm.newVersion).to.eql(null)
      expect(data.alarm.message).to.eql(
        'Actualización del CAN100 detenida: el chip CAN respondió de forma anormal (configuración)'
      )
    })

    it('should parse GTCVN on GV310LAU', () => {
      const raw =
        '+RESP:GTCVN,6E1203,869158008709145,GV310LAU,2.2.1d,,,,,20150323013841,2166$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm).to.eql({
        type: 'GTCVN',
        canVersion: '2.2.1d',
        message: 'Versión del CAN100: 2.2.1d'
      })
      expect(data.datetime).to.eql(new Date('2015-03-23T01:38:41Z'))
    })

    it('should parse a real GTCVN with empty version (GV310LAU 14.00, CCTI)', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTCVN,6E0E00,868589061097682,,,,,,,20261204114322,945A$'
        )
      )
      expect(data.device).to.eql('Queclink-GV310LAU')
      expect(data.alarm).to.eql({
        type: 'GTCVN',
        canVersion: null,
        message: 'Versión del CAN100'
      })
      expect(data.datetime).to.eql(new Date('2026-12-04T11:43:22Z'))
    })

    it('should parse GTCVN on GV58LAU', () => {
      const raw =
        '+RESP:GTCVN,8020040803,866314060000187,GV58LAU-2,2.3.12,,,,,20231208112028,A1BC$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV58LAU')
      expect(data.alarm.canVersion).to.eql('2.3.12')
    })

    it('should parse GTCSN keeping the serial as a string', () => {
      const raw =
        '+RESP:GTCSN,6E1203,865585040277810,GV310LAU,0021000540,,,,,20200519065758,18EE$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV310LAU')
      expect(data.alarm).to.eql({
        type: 'GTCSN',
        canSerial: '0021000540',
        message: 'Número de serie del CAN100: 0021000540'
      })
      expect(data.datetime).to.eql(new Date('2020-05-19T06:57:58Z'))
    })

    it('should parse GTCSN on GV58LAU', () => {
      const raw =
        '+RESP:GTCSN,8020040803,866314060000187,GV58LAU-2,2100779,,,,,20231208112146,A1C5$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV58LAU')
      expect(data.alarm.canSerial).to.eql('2100779')
    })

    it('should parse GTCML with a car model on GV310LAU', () => {
      const raw =
        '+RESP:GTCML,6E1203,866775051508042,GV310LAU,1,Citroen Berlingo (08-),1,,,20220630054310,0021$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm).to.eql({
        type: 'GTCML',
        modelId: 1,
        modelName: 'Citroen Berlingo (08-)',
        isClass: false,
        syncStatus: 1,
        message: 'CAN100 sincronizado con el vehículo'
      })
      expect(data.datetime).to.eql(new Date('2022-06-30T05:43:10Z'))
    })

    it('should flag GTCML sync as a class id', () => {
      const raw =
        '+RESP:GTCML,8020040803,866314060179445,GV58LAU,12,sync,1,,,20231220131924,0021$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.alarm.modelId).to.eql(12)
      expect(data.alarm.modelName).to.eql('sync')
      expect(data.alarm.isClass).to.eql(true)
    })

    it('should parse GTCML with empty model and a car name with commas', () => {
      const empty = queclink.parse(
        Buffer.from(
          '+RESP:GTCML,8020040803,866314060179445,GV58LAU,,,2,,,20231220131924,0021$'
        )
      )
      expect(empty.alarm).to.eql({
        type: 'GTCML',
        modelId: null,
        modelName: null,
        isClass: false,
        syncStatus: 2,
        message: 'El CAN100 no está bien conectado al bus CAN'
      })
      const commas = queclink.parse(
        Buffer.from(
          '+RESP:GTCML,6E1203,866775051508042,GV310LAU,345,Ford Ranger 2.2, 3.2 (11-),1,,,20220630054310,0021$'
        )
      )
      expect(commas.alarm.modelName).to.eql('Ford Ranger 2.2, 3.2 (11-)')
      expect(commas.alarm.syncStatus).to.eql(1)
    })

    it('should parse real GTCML reads from a CCTI fleet (GV310LAU)', () => {
      const cls = queclink.parse(
        Buffer.from(
          '+RESP:GTCML,6E0E00,868589060800920,,31,sync,,,,20261203224233,3B95$'
        )
      )
      expect(cls.device).to.eql('Queclink-GV310LAU')
      expect(cls.alarm).to.eql({
        type: 'GTCML',
        modelId: 31,
        modelName: 'sync',
        isClass: true,
        syncStatus: null,
        message:
          'Clase de vehículo del CAN100 por sincronización automática: 31'
      })
      expect(cls.datetime).to.eql(new Date('2026-12-03T22:42:33Z'))

      const oldProtocol = queclink.parse(
        Buffer.from(
          '+RESP:GTCML,6E0C03,868589060369470,,1,sync,,,,20261203224239,1C95$'
        )
      )
      expect(oldProtocol.device).to.eql('Queclink-GV310LAU')
      expect(oldProtocol.alarm.modelId).to.eql(1)
      expect(oldProtocol.alarm.isClass).to.eql(true)

      const noModel = queclink.parse(
        Buffer.from(
          '+RESP:GTCML,6E0E00,868589060808006,,0,,,,,20261203224213,C2ED$'
        )
      )
      expect(noModel.alarm).to.eql({
        type: 'GTCML',
        modelId: 0,
        modelName: null,
        isClass: false,
        syncStatus: null,
        message: 'El CAN100 no ha obtenido un modelo de vehículo'
      })
    })

    it('should parse real GTCML resync answers from a CCTI fleet (GV310LAU)', () => {
      const off = queclink.parse(
        Buffer.from(
          '+RESP:GTCML,6E0E00,868589060811083,,,,2,,,20261203231919,9383$'
        )
      )
      expect(off.alarm).to.eql({
        type: 'GTCML',
        modelId: null,
        modelName: null,
        isClass: false,
        syncStatus: 2,
        message: 'El CAN100 no está bien conectado al bus CAN'
      })
      const ok = queclink.parse(
        Buffer.from(
          '+RESP:GTCML,6E0E00,868589060820845,,,,1,,,20261203232201,937D$'
        )
      )
      expect(ok.alarm.syncStatus).to.eql(1)
      expect(ok.alarm.modelId).to.eql(null)
      expect(ok.alarm.message).to.eql('CAN100 sincronizado con el vehículo')
    })

    it('should parse real GTCSN answers from a CCTI fleet (GV310LAU)', () => {
      const a = queclink.parse(
        Buffer.from(
          '+RESP:GTCSN,6E0E00,868589060800920,,3209076,,,,,20261203224227,3B93$'
        )
      )
      expect(a.device).to.eql('Queclink-GV310LAU')
      expect(a.alarm.canSerial).to.eql('3209076')
      expect(a.datetime).to.eql(new Date('2026-12-03T22:42:27Z'))
      const b = queclink.parse(
        Buffer.from(
          '+RESP:GTCSN,6E0C03,868589060369470,,3200746,,,,,20261203224230,1C93$'
        )
      )
      expect(b.alarm.canSerial).to.eql('3200746')
      const empty = queclink.parse(
        Buffer.from(
          '+RESP:GTCSN,6E0E00,868589060808006,,,,,,,20261203224157,C2E6$'
        )
      )
      expect(empty.alarm).to.eql({
        type: 'GTCSN',
        canSerial: null,
        message: 'Número de serie del CAN100'
      })
    })

    it('should parse the +ACK:GTCFU with its serial', () => {
      const raw =
        '+ACK:GTCFU,8020040803,866314060873492,GV58LAU,00A1,20250317032357,0098$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.rawCommand).to.eql('GTCFU')
      expect(data.serial).to.eql(161)
      expect(data.message).to.eql('Actualización del CAN100')
    })
  })

  describe('protocol version (header)', () => {
    it('should add major, minor and name keeping version', () => {
      expect(utils.getProtocolVersion('6E0D02')).to.eql({
        raw: '6E0D02',
        deviceType: 'GV310LAU',
        version: '13.2',
        major: 13,
        minor: 2,
        name: '13.02'
      })
      expect(utils.getProtocolVersion('6E0D14').name).to.eql('13.20')
      expect(utils.getProtocolVersion('6E0E00').name).to.eql('14.00')
      expect(utils.getProtocolVersion('410101').name).to.eql('1.01')
      expect(utils.getProtocolVersion('8020040803')).to.eql({
        raw: '8020040803',
        deviceType: 'GV58LAU',
        version: '8.3',
        major: 8,
        minor: 3,
        name: '8.03'
      })
    })

    it('should expose it on parsed messages', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTCVN,6E0E00,868589061097682,,,,,,,20261204114322,945A$'
        )
      )
      expect(data.protocolVersion).to.eql({
        raw: '6E0E00',
        deviceType: 'GV310LAU',
        version: '14.0',
        major: 14,
        minor: 0,
        name: '14.00'
      })
    })

    it('should leave GL533CG without major, minor and name', () => {
      const version = utils.getProtocolVersion('C3010005')
      expect(version).to.not.have.property('name')
      expect(version).to.not.have.property('major')
    })
  })

  describe('device versions (GTVER / GTATI)', () => {
    it('should convert 4 hex characters versions', () => {
      expect(utils.getHexVersion('0A0A')).to.eql({
        raw: '0A0A',
        major: 10,
        minor: 10,
        name: '10.10'
      })
      expect(utils.getHexVersion('0A01').name).to.eql('10.01')
      expect(utils.getHexVersion('010A').name).to.eql('1.10')
      expect(utils.getHexVersion('0106').name).to.eql('1.06')
      expect(utils.getHexVersion('')).to.eql(null)
      expect(utils.getHexVersion('10A01')).to.eql({
        raw: '10A01',
        major: null,
        minor: null,
        name: null
      })
    })

    it('should name firmwares with and without branch', () => {
      expect(utils.getFirmwareName('000101')).to.eql('R00A01V01')
      expect(utils.getFirmwareName('021109')).to.eql('R02A17V09')
      expect(utils.getFirmwareName('080F')).to.eql('8.15')
      expect(utils.getFirmwareName('')).to.eql(null)
    })

    it('should parse GTVER on GV75W with MCU version', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTVER,410101,863835020303983,,GV75W,0106,0101,0100,20160407094253,0628$'
        )
      )
      expect(data.device).to.eql('Queclink-GV75W')
      expect(data.alarm).to.eql({
        type: 'GTVER',
        status: 'CONFIG',
        firmware: { raw: '0106', major: 1, minor: 6, name: '1.06', value: 1.6 },
        hardware: { raw: '0101', major: 1, minor: 1, name: '1.01', value: 1.1 },
        mcu: { raw: '0100', major: 1, minor: 0, name: '1.00' },
        message: 'FW: 1.06 - HW: 1.01'
      })
    })

    it('should parse GTVER on GV300W without MCU version', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTVER,270802,862170013895931,,GV300W,0A0A,0101,20160407094253,0628$'
        )
      )
      expect(data.device).to.eql('Queclink-GV300W')
      expect(data.alarm.firmware).to.eql({
        raw: '0A0A',
        major: 10,
        minor: 10,
        name: '10.10',
        value: 10.1
      })
      expect(data.alarm.hardware.name).to.eql('1.01')
      expect(data.alarm.mcu).to.eql(undefined)
    })

    it('should parse a real GTVER from GV75W', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTVER,410605,864802032553103,,GV75W,0908,0204,040A,20261204193255,2BCD$'
        )
      )
      expect(data.device).to.eql('Queclink-GV75W')
      expect(data.alarm.firmware.name).to.eql('9.08')
      expect(data.alarm.hardware.name).to.eql('2.04')
      expect(data.alarm.mcu).to.eql({
        raw: '040A',
        major: 4,
        minor: 10,
        name: '4.10'
      })
    })

    it('should parse a real GTVER from GV300W', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTVER,271102,863457051608691,gv300w,GV300W,1303,010B,0800,20261204193258,9392$'
        )
      )
      expect(data.device).to.eql('Queclink-GV300W')
      expect(data.alarm.firmware.name).to.eql('19.03')
      expect(data.alarm.hardware.name).to.eql('1.11')
      expect(data.alarm.mcu).to.eql({
        raw: '0800',
        major: 8,
        minor: 0,
        name: '8.00'
      })
      expect(data.alarm.message).to.eql('FW: 19.03 - HW: 1.11')
    })

    it('should keep the deprecated value on GTVER of newer models', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTVER,6E1203,862170013895931,,GV310LAU,0A01,0101,20160407094253,0628$'
        )
      )
      expect(data.alarm.firmware).to.eql({
        raw: '0A01',
        major: 10,
        minor: 1,
        name: '10.01',
        value: 10.1
      })
      expect(data.alarm.message).to.eql('FW: 10.01 - HW: 1.01')
    })

    it('should parse GTATI on GV310LAU (protocol example)', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTATI,6E1203,866314060228424,GV310LAU,001C1331,0313,0103,0300,0103,0110,0104,EFBA,44,866314060228424,20230713204319,056D$'
        )
      )
      expect(data.device).to.eql('Queclink-GV310LAU')
      expect(data.datetime).to.eql(new Date('2023-07-13T20:43:19Z'))
      expect(data.alarm).to.eql({
        type: 'GTATI',
        status: 'CONFIG',
        atiMask: '001C1331',
        firmwareVersion: '0313',
        firmwareName: '3.19',
        hardwareVersion: { raw: '0103', major: 1, minor: 3, name: '1.03' },
        btFirmwareVersion: { raw: '0300', major: 3, minor: 0, name: '3.00' },
        btBootVersion: { raw: '0103', major: 1, minor: 3, name: '1.03' },
        mcuVersion: { raw: '0110', major: 1, minor: 16, name: '1.16' },
        mcuBootVersion: { raw: '0104', major: 1, minor: 4, name: '1.04' },
        flashId: 'EFBA',
        sensorId: '44',
        modemImei: '866314060228424',
        message: 'Versiones del equipo: FW: 3.19 - HW: 1.03'
      })
    })

    it('should parse GTATI on GV58LAU (protocol example)', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTATI,8020040803,866314060268081,GV58LAU-A07,001C1031,080F,0101,0402,0104,EFBA,44,866314060268081,20230713204319,056D$'
        )
      )
      expect(data.device).to.eql('Queclink-GV58LAU')
      expect(data.alarm.firmwareName).to.eql('8.15')
      expect(data.alarm.btFirmwareVersion.name).to.eql('4.02')
      expect(data.alarm.mcuVersion).to.eql(null)
      expect(data.alarm.mcuBootVersion).to.eql(null)
      expect(data.alarm.modemImei).to.eql('866314060268081')
    })

    it('should parse GTATI on GV57CG (protocol example)', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTATI,8020060402,867488060596284,GV57CG,00181001,010D,0101,A4,867488060596284,20230524052217,0297$'
        )
      )
      expect(data.device).to.eql('Queclink-GV57CG')
      expect(data.alarm.firmwareName).to.eql('1.13')
      expect(data.alarm.hardwareVersion.name).to.eql('1.01')
      expect(data.alarm.btFirmwareVersion).to.eql(null)
      expect(data.alarm.flashId).to.eql(null)
      expect(data.alarm.sensorId).to.eql('A4')
    })

    it('should parse a real GTATI from GV310LAU 14.00', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTATI,6E0E00,868589061140664,,001C1331,0F0D,0103,0404,0103,0110,0104,EFBA,44,866314062765035,20261204193233,F4D0$'
        )
      )
      expect(data.device).to.eql('Queclink-GV310LAU')
      expect(data.alarm.firmwareVersion).to.eql('0F0D')
      expect(data.alarm.firmwareName).to.eql('15.13')
      expect(data.alarm.hardwareVersion.name).to.eql('1.03')
      expect(data.alarm.btFirmwareVersion.name).to.eql('4.04')
      expect(data.alarm.mcuVersion.name).to.eql('1.16')
      expect(data.alarm.mcuBootVersion.name).to.eql('1.04')
      expect(data.alarm.flashId).to.eql('EFBA')
      expect(data.alarm.sensorId).to.eql('44')
      // The modem IMEI is not the device IMEI on this unit, and that is real
      expect(data.alarm.modemImei).to.eql('866314062765035')
      expect(data.imei).to.eql('868589061140664')
      expect(data.datetime).to.eql(new Date('2026-12-04T19:32:33Z'))
    })

    it('should parse a real GTATI from GV58LAU 9.00', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTATI,8020040900,866314061851570,,001C1031,090D,0105,0402,0104,EFBA,A4,866314061851570,20261204193234,26FB$'
        )
      )
      expect(data.device).to.eql('Queclink-GV58LAU')
      expect(data.alarm.firmwareName).to.eql('9.13')
      expect(data.alarm.hardwareVersion.name).to.eql('1.05')
      expect(data.alarm.btFirmwareVersion.name).to.eql('4.02')
      expect(data.alarm.btBootVersion.name).to.eql('1.04')
      expect(data.alarm.mcuVersion).to.eql(null)
      expect(data.alarm.mcuBootVersion).to.eql(null)
      expect(data.alarm.sensorId).to.eql('A4')
      expect(data.alarm.modemImei).to.eql('866314061851570')
    })

    it('should name a firmware with branch on GTATI', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTATI,6E1203,866314060228424,GV310LAU,00001001,021109,0104,20230713204319,056D$'
        )
      )
      expect(data.alarm.firmwareVersion).to.eql('021109')
      expect(data.alarm.firmwareName).to.eql('R02A17V09')
      expect(data.alarm.hardwareVersion.name).to.eql('1.04')
    })
  })

  describe('self calibration status (GTSCS)', () => {
    it('should return calibration matrix on GV310LAU when calibrated', () => {
      const raw =
        '+RESP:GTSCS,6E1203,865585040006649,GV310LAU,2,-0.06,0.88,-0.48,-0.97,0.05,0.22,0.22,0.48,0.85,20261002120000,1A2B$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV310LAU')
      expect(data.type).to.eql('data')
      expect(data.alarm.type).to.eql('GTSCS')
      expect(data.alarm.selfCalibration).to.eql(true)
      expect(data.alarm.calibrationStatus).to.eql(2)
      expect(data.alarm.message).to.eql('Acelerómetro calibrado')
      expect(data.loc).to.eql(null)
      expect(data.hdop).to.eql(null)
      expect(data.datetime).to.eql(new Date('2026-10-02T12:00:00Z'))
      expect(data.calibration).to.eql({
        xForward: -0.06,
        yForward: 0.88,
        zForward: -0.48,
        xSide: -0.97,
        ySide: 0.05,
        zSide: 0.22,
        xVertical: 0.22,
        yVertical: 0.48,
        zVertical: 0.85
      })
    })

    it('should return no matrix on GV58LAU when not calibrated', () => {
      const raw =
        '+BUFF:GTSCS,8020040A00,866314061835664,GV58LAU,1,20261002120000,1A2C$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV58LAU')
      expect(data.history).to.eql(true)
      expect(data.alarm.selfCalibration).to.eql(false)
      expect(data.alarm.calibrationStatus).to.eql(1)
      expect(data.alarm.message).to.eql(
        'Autocalibración del acelerómetro no realizada'
      )
      expect(data.calibration).to.eql(null)
      expect(data.datetime).to.eql(new Date('2026-10-02T12:00:00Z'))
    })
  })

  describe('multi-point GNSS reports', () => {
    it('should return satellites of each point on GV30CAU GTFRI', () => {
      const raw =
        '+RESP:GTFRI,80201C0200,866714080286072,,27764,10,3,1,47.4,346,541.6,-70.629206,-33.482745,20260924135952,0730,0001,3337,008D2D02,01,11,1,47.8,323,542.2,-70.629506,-33.482205,20260924135957,0730,0001,3337,008D2D02,01,22,1,42.1,319,543.0,-70.629956,-33.481780,20260924140002,0730,0001,3337,008D2D02,01,33,52.4,0000003:07:13,,,,100,220100,,,,20260924140004,0524$'
      const data = queclink.parse(Buffer.from(raw))
      // El punto principal es el último (el más reciente)
      expect(data.datetime).to.eql(new Date('2026-09-24T14:00:02Z'))
      expect(data.satellites).to.eql(33)
      expect(data.moreData.map(x => x.satellites)).to.eql([11, 22])
      expect(data.odometer).to.eql(52.4)
    })

    it('should return satellites of each point on GV58LAU GTERI', () => {
      const raw =
        '+RESP:GTERI,8020040A00,866314061835664,,00000100,28174,10,3,1,28.4,339,489.0,-70.710936,-33.342062,20260924155949,0730,0001,333A,007ECF03,01,12,1,24.9,339,488.9,-70.711086,-33.341726,20260924155954,0730,0001,333A,007ECF03,01,10,1,22.0,338,487.8,-70.711218,-33.341442,20260924155959,0730,0001,333A,007ECF03,01,07,3193.5,0000109:59:25,,,,100,220100,,1,02,6,5,23D600BF,283F,,7805414BBD35,1,3373,1,91,1.91,95,20260924160000,0D2F$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.device).to.eql('Queclink-GV58LAU')
      expect(data.satellites).to.eql(7)
      expect(data.moreData.map(x => x.satellites)).to.eql([12, 10])
      expect(data.odometer).to.eql(3193.5)
    })
  })

  describe('GV30CAU', () => {
    it('should return backup battery on GTBPL', () => {
      const raw =
        '+RESP:GTBPL,80201C0200,866714080280679,,3.70,1,0.0,0,490.9,-70.705872,-33.461316,20260924022957,0730,0001,333F,03AD777B,01,32,20260924022959,08A1$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.voltage.battery).to.eql(3.7)
      expect(data.satellites).to.eql(32)
    })

    it('should return satellites on GTMPF', () => {
      const raw =
        '+RESP:GTMPF,80201C0200,866714080280679,,1,0.0,0,503.7,-70.705835,-33.461315,20260923231125,0730,0001,333F,00313302,01,30,20260923231125,0848$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.satellites).to.eql(30)
    })

    it('should return used satellites in decimal on GTGSS', () => {
      const raw =
        '+RESP:GTGSS,80201C0200,866714080288359,,0,12,21,,0,0.0,279,8.1,-71.543217,-32.972579,20260923174950,0730,0003,EA6F,00070B34,01,0,20260923175450,83F7$'
      const data = queclink.parse(Buffer.from(raw))
      expect(data.usedSatellites).to.eql(12)
    })

    it('should parse GTFRI report', () => {
      const raw = Buffer.from(
        '+RESP:GTFRI,80202100,862170013895931,,00,1,1,4.3,92,70.0,0.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,12345:12:34,,80,210100,,,,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-GV30CAU')
      expect(data.type).to.eql('data')
      expect(data.imei).to.eql('862170013895931')
      expect(data.alarm.type).to.eql('Gps')
      expect(data.loc.type).to.eql('Point')
      expect(data.loc.coordinates).to.eql([121.354335, 31.222073])
      expect(data.speed).to.eql(92)
      expect(data.gpsStatus).to.equal(true)
      expect(data.hdop).to.eql(4.3)
    })

    it('should parse GTHBD heartbeat', () => {
      const raw = Buffer.from(
        '+RESP:GTHBD,80202100,862170013895931,,00,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-GV30CAU')
      expect(data.alarm.type).to.eql('Heartbeat')
    })

    it('should parse GTTOW alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTTOW,80202100,862170013895931,,00,1,1,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,,,,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-GV30CAU')
      expect(data.alarm.type).to.eql('Towing')
    })

    it('should parse GTSPD alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTSPD,80202100,862170013895931,,00,0,1,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,2000.0,,,,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-GV30CAU')
      expect(data.alarm.type).to.eql('Over_Speed')
    })

    it('should parse GTIGN event', () => {
      const raw = Buffer.from(
        '+RESP:GTIGN,80202100,862170013895931,,00,0,0.8,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,,,,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-GV30CAU')
      expect(data.alarm.type).to.eql('DI')
      expect(data.alarm.status).to.equal(true)
    })

    it('should parse GTIGF event', () => {
      const raw = Buffer.from(
        '+RESP:GTIGF,80202100,862170013895931,,00,0,0.8,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,,,,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-GV30CAU')
      expect(data.alarm.type).to.eql('DI')
      expect(data.alarm.status).to.equal(false)
    })

    it('should parse GTINF report', () => {
      const raw = Buffer.from(
        '+RESP:GTINF,80202100,862170013895931,,21,3,5,0,0,89223456789012345,3.8,1,01,1,00000000,1,4.2,0,0,0,20090214013254,2102,2102,2102,00,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-GV30CAU')
      expect(data.alarm.type).to.eql('General_Info_Report')
    })

    it('should parse GTEPS alarm', () => {
      const raw = Buffer.from(
        '+RESP:GTEPS,80202100,862170013895931,,00,3500,1,1,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-GV30CAU')
      expect(data.alarm.type).to.eq('External_Low_battery')
    })

    it('should parse GTPNA event', () => {
      const raw = Buffer.from(
        '+RESP:GTPNA,80202100,862170013895931,,20090214013254,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-GV30CAU')
      expect(data.alarm.type).to.eql('Power')
      expect(data.alarm.status).to.equal(true)
      expect(data.loc).to.eql(null)
    })

    it('should parse GTPFA event', () => {
      const raw = Buffer.from(
        '+RESP:GTPFA,80202100,862170013895931,,20090214013254,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-GV30CAU')
      expect(data.alarm.type).to.eql('Power')
      expect(data.alarm.status).to.equal(false)
      expect(data.loc).to.eql(null)
    })

    it('should parse GTVER report', () => {
      const raw = Buffer.from(
        '+RESP:GTVER,80202100,862170013895931,,00,10A01,20A00,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-GV30CAU')
      expect(data.alarm.type).to.eql('GTVER')
    })

    it('should parse GTCRA event', () => {
      const raw = Buffer.from(
        '+RESP:GTCRA,80202100,862170013895931,,00,0.8,4.3,92,70.0,121.354335,31.222073,20090214013254,0460,0000,18d8,6141,00,,,,20090214093254,11F0$'
      )
      const data = queclink.parse(raw)
      expect(data.device).to.eql('Queclink-GV30CAU')
      expect(data.alarm.type).to.eql('Crash')
    })
  })

  describe('CAN data (GTCAN)', () => {
    const vvvh52 =
      '+RESP:GTCAN,6E0E00,868589061108679,,00,1,E03153CF,XLRTSH432SG547329,2,H381813,14320.79,63,H11.5,P99.20,,682.86,567.22,FFFF,0.00,0.00,153DFF,P100.00,,,,,,,,663484,3411,918.51,198.69,25.63,,,0000,,,0,0.0,57,566.3,-70.620145,-33.477219,20261007131836,0730,0003,C35C,00018D34,01,12,20261007131836,8ACA$'
    const vjlv15 =
      '+RESP:GTCAN,6E0E00,868589061006048,,00,1,E03735AF,9BM968403TB421296,2,H1032932,,1556,,P41.60,0,1827.26,628.97,FFFF,0688,,0.01,0.00,735BFF,P84.00,,,,,,,,4323581,803472,2456.23,852.26,45433,,,0000,55,101,,,1,83.4,273,140.8,-71.316592,-33.653601,20261007131849,0730,0009,091A,003BA646,01,12,20261007131849,F3C1$'
    const vhwj95 =
      '+RESP:GTCAN,6E0E00,868589060716597,,00,1,E03D5B9F,,2,H1632377,48218.07,11,H0.5,P100.00,,2640.55,2234.42,770.73,0F3F,,00,0.00,0.00,D5BAFF,P89.00,,5084,4547,0,1,0,,816959,2640.55,1212.14,129.44,,,,0800,0,,,,1,11.3,24,-2.2,-71.625133,-33.605622,20261007131848,0730,0001,1454,003D5902,01,12,20261007131848,5F1F$'

    it('should return fuel consumption in L/h', () => {
      const can = queclink.parse(Buffer.from(vvvh52)).can
      expect(can.fuelConsumption).to.eql(11.5)
      expect(can.fuelConsumptionUnit).to.eql('L/h')
      expect(can.fuelLevel).to.eql(99.2)
      expect(can.totalDistance).to.eql(38181.3)
      expect(can.canExpanded.adBlueLevel).to.eql(100)
      expect(can.canExpanded.adBlueLevelUnit).to.eql('%')
    })

    it('should return fuel consumption in L/100km', () => {
      expect(utils.parseCanData('M3.2', 'fuelConsumption')).to.eql(3.2)
      expect(utils.parseCanData('M3.2', 'fuelConsumptionUnit')).to.eql(
        'L/100km'
      )
    })

    it('should return range in km from hectometers without prefix', () => {
      expect(utils.parseCanData('3960', 'range')).to.eql(396)
    })

    it('should return no valid tachograph data when FFFF', () => {
      const tachograph = queclink.parse(Buffer.from(vvvh52)).can.tachograph
      expect(tachograph.raw).to.eql('FFFF')
      expect(tachograph.validDriverData).to.eql(false)
      expect(tachograph.insertedDriverCard).to.eql(null)
      expect(tachograph.driverWorkingState).to.eql(null)
      expect(tachograph.driver2.validDriverData).to.eql(false)
    })

    it('should return tachograph data of both drivers', () => {
      const tachograph = queclink.parse(Buffer.from(vhwj95)).can.tachograph
      expect(tachograph.validDriverData).to.eql(true)
      expect(tachograph.insertedDriverCard).to.eql(true)
      expect(tachograph.driverWorkingState).to.eql('driving')
      expect(tachograph.drivingTimeState).to.eql('other')
      expect(tachograph.driver2.driverWorkingState).to.eql('rest')
      expect(tachograph.driver2.insertedDriverCard).to.eql(true)
    })

    it('should return indicators with bit 0 as least significant bit', () => {
      const indicators = queclink.parse(Buffer.from(vjlv15)).can.indicators
      expect(indicators.raw).to.eql('0688')
      expect(indicators.lowFuel).to.eql(false)
      expect(indicators.cruiseControl).to.eql(true)
      expect(indicators.centralLock).to.eql(true)
      expect(indicators.runningLights).to.eql(true)
      expect(indicators.lowBeams).to.eql(true)
      expect(indicators.trunk).to.eql(false)
    })

    it('should return lights and doors with bit 0 as least significant bit', () => {
      const raw = vvvh52
        .replace(',E03153CF,', ',E03F53CF,')
        .replace(',FFFF,0.00,0.00,', ',FFFF,0001,24,03,0.00,0.00,')
      const can = queclink.parse(Buffer.from(raw)).can
      expect(can.indicators.lowFuel).to.eql(true)
      expect(can.lights.highBeams).to.eql(true)
      expect(can.lights.hazard).to.eql(true)
      expect(can.lights.running).to.eql(false)
      expect(can.doors.driver).to.eql(true)
      expect(can.doors.passenger).to.eql(true)
      expect(can.doors.hood).to.eql(false)
    })

    it('should return every dashboard indicator off when expansion information is 0000', () => {
      const info = queclink.parse(Buffer.from(vvvh52)).can.canExpanded
        .expansionInformation
      expect(info.raw).to.eql('0000')
      expect(info.ABSFailureIndicator).to.eql(false)
      expect(info.checkEngineIndicator).to.eql(false)
      expect(info.oilLevelLowIndicator).to.eql(false)
    })

    it('should return the dashboard indicator that is on in expansion information', () => {
      const raw = vvvh52.replace(',,,0000,,,', ',,,0080,,,')
      const info = queclink.parse(Buffer.from(raw)).can.canExpanded
        .expansionInformation
      expect(info.raw).to.eql('0080')
      expect(info.ABSFailureIndicator).to.eql(true)
      expect(info.checkEngineIndicator).to.eql(false)
    })

    it('should return null expansion information when the field is empty', () => {
      const raw = vvvh52.replace(',,,0000,,,', ',,,,,,')
      const can = queclink.parse(Buffer.from(raw)).can
      expect(can.canExpanded.expansionInformation).to.eql(null)
    })
  })

  describe('crash fixes', () => {
    it('should not throw on GTERI with 1-wire and empty CAN data', () => {
      const raw = Buffer.from(
        '+RESP:GTERI,6E0E00,868589060596890,,00000006,0,10,1,1,0.1,314,536.6,-70.700586,-33.539057,20261007070904,0730,0001,3341,01DEB17A,01,12,24698.7,0000389:32:47,,,,95,110000,0,0,0,203FFFFF,,,,,,,,,,,,,,,,,,,,,,,FFFFFF,,,,,,,,,,,,,,,,,,,,,,,,,20261007070906,9FB4$'
      )
      const data = queclink.parse(raw)
      expect(data.can.comunicationOk).to.eql(false)
      expect(data.can.canAppendMask.hex).to.eql('203FFFFF')
      expect(data.odometer).to.eql(24698.7)
      expect(data.hourmeter).to.be.closeTo(389.546, 0.001)
      expect(data.loc.coordinates).to.eql([-70.700586, -33.539057])
    })

    it('should not throw on CAN data with empty mask', () => {
      const canData = utils.getCanData(['0', ''], 0, 'GTERI')
      expect(canData[3].comunicationOk).to.eql(false)
      expect(canData[3].canAppendMask.hex).to.eql(null)
      expect(canData[3].totalDistance).to.eql(null)
    })

    it('should return GTTMP alarm with temperature trend', () => {
      const base =
        '+RESP:GTTMP,6E0E00,862170013894694,GV310LAU,,12183,RT,1,2,0.0,266,88.9,117.129568,31.837759,20230628081232,0460,0000,550B,085B,01,1,0.0,12345:12:34,11574,10574,9644,01,01,,,,28131A4103000056,,28,20130627054009,0028$'
      const rising = queclink.parse(Buffer.from(base.replace('RT', '02')))
      expect(rising.alarm.status).to.eql(true)
      expect(rising.alarm.trend).to.eql('increasing')
      expect(rising.alarm.message).to.eql('Temperatura fuera de rango (28°C)')
      const back = queclink.parse(Buffer.from(base.replace('RT', '03')))
      expect(back.alarm.status).to.eql(false)
      expect(back.alarm.trend).to.eql('increasing')
      expect(back.alarm.message).to.eql(
        'Regreso a temperatura dentro de rango (28°C)'
      )
    })

    it('should not throw on BLE raw data helpers without data', () => {
      expect(utils.getBleTempInCelciousDegrees('WTH301', undefined)).to.eql(
        null
      )
      expect(utils.getBleHumidityInRH('WTH301', undefined)).to.eql(null)
      expect(utils.getTirePressureInPSI(undefined)).to.eql(null)
    })

    it('should not throw on GV310LAU manual GTERI example with BLE', () => {
      const raw = Buffer.from(
        '+RESP:GTERI,6E0E00,864696060004173,GV310LAU,00000100,,10,1,1,0.0,0,115.8,117.129356,31.839248,20230808061540,0460,0001,DF5C,05FE6667,03,15,,4.0,0000102:34:33,4219,10466,15,100,210000,9,1,0,06,12,0,001A42A2,0617,TMPS,08351B00043C,1,26,65,20231030085704,20231030085704,0017$'
      )
      expect(() => queclink.parse(raw)).to.not.throw()
    })
  })

  describe('hourmeter in hours', () => {
    it('should return hourmeter in hours on GV58LAU GTIGN', () => {
      const raw = Buffer.from(
        '+RESP:GTIGN,8020040802,866314061631675,,380,0,0.0,223,486.1,-70.760953,-33.395442,20261007074002,0730,0001,3338,003F6101,01,12,0002627:07:11,30403.7,20261007074124,07D2$'
      )
      const data = queclink.parse(raw)
      expect(data.hourmeter).to.be.closeTo(2627.1197, 0.0001)
      expect(data.odometer).to.eql(30403.7)
    })

    it('should return hourmeter in hours on GV58LAU GTIGF', () => {
      const raw = Buffer.from(
        '+RESP:GTIGF,8020040900,866314061822084,,335,1,0.1,309,28.5,-70.389247,-23.596181,20261007074103,0730,0001,0836,002DA208,01,12,0000541:41:54,2821.5,20261007074103,1C7C$'
      )
      const data = queclink.parse(raw)
      expect(data.hourmeter).to.be.closeTo(541.6983, 0.0001)
      expect(data.odometer).to.eql(2821.5)
    })

    it('should return hourmeter in hours on GV310LAU and GV30CAU GTVGN', () => {
      const raw =
        '+RESP:GTVGN,6E0E00,135790246811220,GV310LAU,00,2,1200,0,4.3,92,70.0,121.354335,31.222073,20230214013254,0460,0000,18d8,085BE2AE,01,1,12345:12:34,2000.0,20231214093254,11F0$'
      for (const r of [raw, raw.replace('6E0E00', '80201C0200')]) {
        const data = queclink.parse(Buffer.from(r))
        expect(data.hourmeter).to.be.closeTo(12345.2094, 0.0001)
        expect(data.odometer).to.eql(2000)
      }
    })
  })

  describe('network type on GTINF', () => {
    const inf =
      '+RESP:GTINF,6E0E00,135790246811220,GV310LAU,16,898600810906F8048812,16,0,1,12000,1,4.40,0,0,1,1,20230214013254,,14798,14,40,0000,0001,+0800,0,20230214093254,11F0$'

    it('should return EGPRS network with CSQ RSSI', () => {
      const gsmInfo = queclink.parse(Buffer.from(inf)).gsmInfo
      expect(gsmInfo.networkType).to.eql('EGPRS')
      expect(gsmInfo.RSSI_quality).to.eql(-81)
    })

    it('should return LTE network with CSQ RSRP', () => {
      for (const protocol of ['6E0E00', '8020040900', '80201C0200']) {
        const raw = inf
          .replace('6E0E00', protocol)
          .replace(',16,0,1,12000,1,', ',60,0,1,12000,3,')
        const gsmInfo = queclink.parse(Buffer.from(raw)).gsmInfo
        expect(gsmInfo.networkType).to.eql('LTE')
        expect(gsmInfo.RSSI_quality).to.be.closeTo(-80.62, 0.01)
        expect(gsmInfo.RSSI_percentage).to.eql(61.86)
      }
    })

    it('should return unknown signal when LTE RSRP is 255', () => {
      const raw = inf.replace(',16,0,1,12000,1,', ',255,0,1,12000,3,')
      const gsmInfo = queclink.parse(Buffer.from(raw)).gsmInfo
      expect(gsmInfo.networkType).to.eql('LTE')
      expect(gsmInfo.RSSI_quality).to.eql(null)
      expect(gsmInfo.RSSI_percentage).to.eql(null)
    })
  })

  describe('external power charge status', () => {
    it('should omit charge when external power voltage is empty', () => {
      const raw = Buffer.from(
        '+RESP:GTERI,6E0C03,868589060716126,,00000100,,10,1,1,5.2,206,1525.9,-69.499665,-23.421765,20261007121455,0730,0001,0837,00550F05,01,12,4462.1,,,,,100,220100,0,1,00,13,0,00000000,4007,,780541484264,1,0,20261007121457,757F$'
      )
      const data = queclink.parse(raw)
      expect(data.status).to.not.have.property('charge')
      expect(data.voltage.inputCharge).to.eql(null)
    })

    it('should return charge status from external power voltage', () => {
      const off = queclink.parse(
        Buffer.from(
          '+RESP:GTFRI,8020040900,866314061801617,,0,10,1,1,0.0,308,163.1,-71.501873,-32.966929,20261007121235,0730,0002,01F7,000FE115,01,9,81129.3,0001579:31:13,,,,62,110000,,,,20261007121457,F52E$'
        )
      )
      expect(off.status.charge).to.eql(false)
      const on = queclink.parse(
        Buffer.from(
          '+RESP:GTFRI,80201C0200,866714080268575,,28763,10,1,1,7.7,101,29.5,-70.431878,-23.102668,20261007083155,0730,0001,0AF1,00353A07,01,30,1651.1,0000035:14:06,,,,100,220100,,,,20261007083207,37D7$'
        )
      )
      expect(on.status.charge).to.eql(true)
      expect(on.voltage.inputCharge).to.eql(28.763)
    })
  })

  describe('driver identification (GTIDA)', () => {
    it('should map GV310LAU/GV58LAU ID report types', () => {
      const authorized = queclink.parse(
        Buffer.from(
          '+RESP:GTIDA,6E0C03,868589060820530,,,01D90B1F01000016,1,1,1,0.0,282,3054.5,-69.055738,-24.265459,20261007074236,0730,0002,00CB,09866F1F,01,12,75976.0,,,,,20261007074236,0B80$'
        )
      )
      expect(authorized.alarm.status).to.eql(true)
      expect(authorized.alarm.reportType).to.eql(1)
      expect(authorized.alarm.message).to.eql(
        'Conductor identificado autorizado'
      )
      const disabled = queclink.parse(
        Buffer.from(
          '+RESP:GTIDA,8020040900,866314061847008,,,16825841,0,1,0,0.0,197,2338.8,-68.056691,-23.538670,20261007081128,0730,0001,0837,002C0A11,01,0,83819.3,,,,,20261007081624,6F9A$'
        )
      )
      expect(disabled.alarm.status).to.eql(false)
      expect(disabled.alarm.reportType).to.eql(0)
      expect(disabled.alarm.message).to.eql(
        'Identificación de conductor deshabilitada'
      )
      const unauthorized = queclink.parse(
        Buffer.from(
          '+RESP:GTIDA,6E0C03,868589060820530,,,01D90B1F01000016,3,1,1,0.0,282,3054.5,-69.055738,-24.265459,20261007074236,0730,0002,00CB,09866F1F,01,12,75976.0,,,,,20261007074236,0B80$'
        )
      )
      expect(unauthorized.alarm.status).to.eql(false)
      expect(unauthorized.alarm.message).to.eql(
        'Conductor identificado no autorizado'
      )
    })
  })

  describe('stolen vehicle recovery (GTSVR)', () => {
    it('should not read odometer or hourmeter from GTSVR', () => {
      const manual = queclink.parse(
        Buffer.from(
          '+RESP:GTSVR,6E0E00,866775051512598,GV310LAU,1,78054125E8F7,7000000000000000000000,,1,0.0,0,56.8,117.129404,31.839378,20221201021215,0460,0000,550B,30A5,01,12,20221201021216,003D$'
        )
      )
      expect(manual.odometer).to.eql(null)
      expect(manual.hourmeter).to.eql(null)
      expect(manual.satellites).to.eql(12)
      expect(manual.loc.coordinates).to.eql([117.129404, 31.839378])
      const real = queclink.parse(
        Buffer.from(
          '+RESP:GTSVR,6E0C03,868589060840983,,0,\n\u0001,3000000000000000000000,,0,0.0,,,-69.083462,-24.315858,20261006194153,,,,,00,20261007074828,AAB1$'
        )
      )
      expect(real.odometer).to.eql(null)
      expect(real.hourmeter).to.eql(null)
    })
  })

  describe('GTCAN GSM block without GNSS block', () => {
    it('should read MCC/MNC/LAC/Cell ID when only the GSM bit is set', () => {
      const withGnss = queclink.parse(
        Buffer.from(
          '+RESP:GTCAN,6E0A03,866775051515393,GV310LAU,02,1,C00FFFFF,,0,,,,,,,,,,0.11,0.10,0.01,0.00,,,0000,,00,,,1,0.0,13,163.4,117.129183,31.839473,20241210033130,0460,0000,550B,0E9E30A5,09,12,0.96,1.09,1.45,20241210033131,1133$'
        )
      )
      const gsmOnly = queclink.parse(
        Buffer.from(
          '+RESP:GTCAN,6E0A03,866775051515393,GV310LAU,02,1,800FFFFF,,0,,,,,,,,,,0.11,0.10,0.01,0.00,,,0000,,00,,,0460,0000,550B,0E9E30A5,09,12,0.96,1.09,1.45,20241210033131,1133$'
        )
      )
      expect(gsmOnly.lac).to.eql(withGnss.lac)
      expect(gsmOnly.cid).to.eql(withGnss.cid)
      expect(gsmOnly.mnc).to.eql(withGnss.mnc)
      expect(gsmOnly.lac).to.eql(0x550b)
    })
  })

  describe('GTINF device status', () => {
    it('should read digital ports, BER quality and external power (GV310LAU)', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTINF,6E0E00,135790246811220,GV310LAU,16,898600810906F8048812,16,0,1,12000,3,4.10,0,1,0,1,20221201021215,F,,,,0005,0001,+0000,0,20221201021216,003D$'
        )
      )
      expect(data.status.input).to.eql({ 1: true, 2: false, 3: true, 4: false })
      expect(data.status.output).to.eql({
        1: true,
        2: false,
        3: false,
        4: false
      })
      expect(data.status.raw).to.eql('00050001')
      expect(data.status.charge).to.eql(true)
      expect(data.gsmInfo.GSM_quality).to.eql(100)
    })

    it('should read digital ports and ignore reserved fields (GV30CAU)', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTINF,8020210100,868487004398475,GV30CAU,21,89860085120216903926,51,99,0,11662,3,4.13,1,1,,,20250306094027,0,,,,01,00,+0000,0,20250306094028,34CB$'
        )
      )
      expect(data.status.input).to.eql({ 1: true, 2: false })
      expect(data.status.output).to.eql({ 1: false })
      expect(data.status.raw).to.eql('0100')
      expect(data.status.charge).to.eql(false)
      expect(data.externalGPSAntenna).to.eql(null)
      expect(data.gsmInfo.GSM_quality).to.eql(null)
    })
  })

  describe('GV30CAU digital input (GTDIS)', () => {
    it('should report DI1 as input 2 (input 1 is ignition)', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTDIS,80201C0200,866714080281149,,,11,1,1,0.0,0,821.1,-70.515627,-33.356228,20261007111221,0730,0001,3331,00317C12,01,24,740.6,20261007111221,4C12$'
        )
      )
      expect(data.alarm.type).to.eql('DI')
      expect(data.alarm.number).to.eql(2)
      expect(data.alarm.status).to.eql(true)
    })
  })

  describe('analog input alarm (GTAIS)', () => {
    it('should set status true when the value is outside the range', () => {
      const outside = queclink.parse(
        Buffer.from(
          '+RESP:GTAIS,6E0E00,868589060793695,,0,20,1,0,5.9,40,1693.1,-73.081801,-41.537301,20261002144959,0730,0001,2776,00407105,01,0,311.5,20261007123111,83D0$'
        )
      )
      expect(outside.alarm).to.eql({ type: 'AI', number: 2, status: true })
      const within = queclink.parse(
        Buffer.from(
          '+RESP:GTAIS,6E0E00,868589060793695,,0,21,1,0,5.9,40,1693.1,-73.081801,-41.537301,20261002144959,0730,0001,2776,00407105,01,0,311.5,20261007123111,83D0$'
        )
      )
      expect(within.alarm.status).to.eql(false)
    })
  })

  describe('alarm texts and details', () => {
    const alarm = raw => queclink.parse(Buffer.from(raw)).alarm
    it('should describe GTDOG RF watchdog reboots (7-9)', () => {
      expect(
        alarm(
          '+BUFF:GTDOG,6E0C03,868589060981613,,,07,1,1,47.1,330,2134.6,-69.216758,-23.136934,20261007070315,,,,,01,12,28494.4,20261007070315,27C6$'
        ).message
      ).to.eql('Módulo de red reiniciado por estar sin señal')
    })
    it('should describe GTPNR RTO reboot', () => {
      expect(
        alarm('+RESP:GTPNR,6E0D02,868589061360379,,2,,,,,20261007074054,39C5$')
          .message
      ).to.eql('Dispositivo reiniciado por comando remoto')
    })
    it('should tell GTPNR from GTPFR with the same reason via event', () => {
      const models = [
        ['6E0D02', '868589061360379'], // GV310LAU
        ['802004', '862524060204001'], // GV58LAU
        ['270E03', '862193020236001'], // GV300W
        ['740100', '862193020236002'], // GV350CEU
        ['802006', '862193020236003'], // GV57CG
        ['80201C0200', '866714080281149'] // GV30CAU
      ]
      for (const [protocol, imei] of models) {
        for (const head of ['+RESP', '+BUFF']) {
          const on = alarm(
            `${head}:GTPNR,${protocol},${imei},,1,,,,,20261007074054,39C5$`
          )
          expect(on).to.include({
            type: 'Power_Reason',
            event: 'Power_On',
            status: true,
            reason: '1',
            message: 'Dispositivo reiniciado por Actualización de Firmware'
          })
          const off = alarm(
            `${head}:GTPFR,${protocol},${imei},,1,,,,,20261007074054,39C5$`
          )
          expect(off).to.include({
            type: 'Power_Reason',
            event: 'Power_Off',
            status: false,
            reason: '1',
            message: 'Dispositivo apagado por batería baja'
          })
        }
      }
    })
    it('should include the jamming network on GTJDS', () => {
      expect(
        alarm(
          '+RESP:GTJDS,6E0E00,135790246811220,GV310LAU,1,3,0,4.3,92,70.0,121.354335,31.222073,20230214013254,0460,0000,18d8,6141,05,1,220100,20230214093254,11F0$'
        ).jammingNetwork
      ).to.eql('2G, 3G y 4G')
      expect(
        alarm(
          '+RESP:GTJDS,80201C0200,866714080281149,,2,3,0,4.3,92,70.0,121.354335,31.222073,20230214013254,0460,0000,18d8,6141,01,1,20230214093254,11F0$'
        ).jammingNetwork
      ).to.eql('2G y 4G')
    })
    it('should use the GV30CAU network table on GTJDR', () => {
      expect(
        alarm(
          '+RESP:GTJDR,80201C0200,866714080281149,,3,1,0.0,0,506.2,-70.705845,-33.461324,20261007074202,0730,0001,333F,03AD7771,01,32,20261007074204,3378$'
        ).jammingNetwork
      ).to.eql('2G y 4G')
    })
    it('should return null status for unknown roaming on GTRMD', () => {
      expect(
        alarm(
          '+RESP:GTRMD,6E0E00,868589060742833,,2,1,0.0,0,506.2,-70.705845,-33.461324,20261007074202,0730,0001,333F,03AD7771,01,12,20261007074204,3378$'
        ).status
      ).to.eql(null)
    })
  })

  describe('multi-point reports use the most recent point', () => {
    it('should use the last point of GV58LAU GTFRI as the main point', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTFRI,8020040900,866314061690846,,28173,10,3,1,18.2,104,601.7,-70.574165,-33.465217,20261007131445,0730,0001,332F,002EEA17,01,12,1,11.7,103,602.5,-70.573934,-33.465254,20261007131450,0730,0001,332F,002EEA17,01,12,1,7.7,108,604.1,-70.573794,-33.465283,20261007131455,0730,0001,332F,002EEA17,01,12,34172.9,0001790:22:03,,,,100,220100,,,,20261007131457,F1E5$'
        )
      )
      expect(data.loc.coordinates).to.eql([-70.573794, -33.465283])
      expect(data.datetime).to.eql(new Date('2026-10-07T13:14:55Z'))
      expect(data.speed).to.eql(7.7)
      expect(data.azimuth).to.eql(108)
      expect(data).to.not.have.property('gpsDatetime')
      expect(data.moreData.map(x => [x.index, x.datetime])).to.eql([
        [1, new Date('2026-10-07T13:14:45Z')],
        [2, new Date('2026-10-07T13:14:50Z')]
      ])
      expect(data.moreData[0].speed).to.eql(18.2)
    })

    it('should use the last point of GV310LAU GTERI as the main point', () => {
      const data = queclink.parse(
        Buffer.from(
          '+RESP:GTERI,6E0E00,868589060737866,,00000002,28147,10,3,1,0.0,215,124.5,-72.609595,-38.734571,20261007125517,0730,0001,238D,00355A01,01,12,1,0.0,215,124.5,-72.609595,-38.734571,20261007125522,0730,0001,238D,00355A01,01,12,1,0.0,215,124.5,-72.609595,-38.734571,20261007125527,0730,0001,238D,00355A01,01,12,45957.9,0000409:26:03,,,,100,220100,2,0,20261007125527,4F0E$'
        )
      )
      expect(data.datetime).to.eql(new Date('2026-10-07T12:55:27Z'))
      expect(data.odometer).to.eql(45957.9)
      expect(data.moreData.map(x => x.datetime)).to.eql([
        new Date('2026-10-07T12:55:17Z'),
        new Date('2026-10-07T12:55:22Z')
      ])
    })
  })
  describe('GV75CG (protocol 7.04 examples)', () => {
    const parse = raw => queclink.parse(Buffer.from(raw))
    it('should detect the GV75CG from the header', () => {
      const data = parse(
        '+RESP:GTFRI,8020140500,864696060004173,GV75CG,11985,10,1,1,0.0,0,118.5,117.129306,31.839197,20230808033438,0460,0001,DF5C,05FE6667,03,15,0,123.5,00123:04:44,,,,100,210000,,,,20230808033438,01B3$'
      )
      expect(data.device).to.eql('Queclink-GV75CG')
      expect(data.protocolVersion).to.eql({
        raw: '8020140500',
        deviceType: 'GV75CG',
        version: '5.0',
        major: 5,
        minor: 0,
        name: '5.00'
      })
    })
    it('should parse GTFRI', () => {
      const data = parse(
        '+RESP:GTFRI,8020140500,864696060004173,GV75CG,11985,10,1,1,0.0,0,118.5,117.129306,31.839197,20230808033438,0460,0001,DF5C,05FE6667,03,15,0,123.5,00123:04:44,,,,100,210000,,,,20230808033438,01B3$'
      )
      expect(data.alarm).to.eql({ type: 'Gps' })
      expect(data.loc.coordinates).to.eql([117.129306, 31.839197])
      expect(data.datetime).to.eql(new Date('2023-08-08T03:34:38Z'))
      expect(data.voltage).to.eql({ battery: 100, inputCharge: 11.985 })
      expect(data.satellites).to.eql(15)
      expect(data.odometer).to.eql(123.5)
      expect(data.hourmeter).to.be.closeTo(123.0789, 0.001)
      expect(data.status.raw).to.eql('210000')
      expect(data.status.input).to.eql({ 1: false, 2: false })
      expect(data.status.output).to.eql({ 1: false, 2: false, 3: false })
    })
    it('should parse GTIGN with ignition on in the device status', () => {
      const data = parse(
        '+RESP:GTIGN,8020140500,135790246811220,GV75CG,1200,0,4.3,92,70.0,121.354335,31.222073,20230214013254,0460,0000,18d8,6141,05,1,220100,12345:12:34,2000.0,20230214093254,11F0$'
      )
      expect(data.alarm).to.include({ type: 'DI', number: 1, status: true })
      expect(data.datetime).to.eql(new Date('2023-02-14T01:32:54Z'))
      expect(data.status.input).to.eql({ 1: true, 2: false })
      expect(data.odometer).to.eql(2000)
      expect(data.hourmeter).to.be.closeTo(12345.2094, 0.001)
    })
    it('should parse GTINF', () => {
      const data = parse(
        '+RESP:GTINF,8020140500,135790246811220,GV75CG,16,898600810906F8048812,16,0,1,12000,3,4.40,0,0,0,,20230214013254,,,,,0000,0001,+0800,0,20230214093254,11F0$'
      )
      expect(data.alarm).to.eql({ type: 'General_Info_Report' })
      expect(data.gsmInfo.SIM_ICC).to.eql('898600810906F8048812')
      expect(data.gsmInfo.networkType).to.eql('LTE')
      expect(data.voltage.inputCharge).to.eql(12)
      expect(data.status.output).to.eql({ 1: true, 2: false, 3: false })
    })
    it('should parse GTDOS', () => {
      const data = parse(
        '+RESP:GTDOS,8020140500,867488060673364,GV75CG,1,2,1,0.0,0,99.8,117.129228,31.839323,20230616080921,0460,0001,DF5C,05FE6667,05,1,220100,20230616080922,40CE$'
      )
      expect(data.alarm).to.include({ type: 'DO', number: 1 })
      expect(data.loc.coordinates).to.eql([117.129228, 31.839323])
    })
    it('should parse GTERI position and device status', () => {
      const data = parse(
        '+RESP:GTERI,8020140500,864696060004173,GV75CG,00000100,,10,1,1,0.0,0,115.8,117.129356,31.839248,20230808061540,0460,0001,DF5C,05FE6667,03,15,4,4.0,0000102:34:33,,,,100,210000,5,1,0,06,12,0,001A42A2,0617,TMPS,08351B00043C,1,26,65,20231030085704,20231030085704,0017$'
      )
      expect(data.loc.coordinates).to.eql([117.129356, 31.839248])
      expect(data.satellites).to.eql(15)
      expect(data.odometer).to.eql(4)
      expect(data.voltage.battery).to.eql(100)
      expect(data.status.raw).to.eql('210000')
    })
    it('should parse GTATI', () => {
      const data = parse(
        '+RESP:GTATI,8020140500,866314060228424,GV75CG,001C1331,0313,0103,0300,0103,0110,0104,EFBA,44,866314060228424,20230713204319,056D$'
      )
      expect(data.alarm).to.include({ type: 'GTATI', status: 'CONFIG' })
      expect(data.alarm.firmwareVersion).to.eql('0313')
      expect(data.alarm.hardwareVersion.name).to.eql('1.03')
      expect(data.alarm.message).to.eql(
        'Versiones del equipo: FW: 3.19 - HW: 1.03'
      )
    })
    it('should parse firmware update reports (GTUPD)', () => {
      const data = parse(
        '+RESP:GTUPD,8020140500,135790246811220,GV75CG,100,,20090101000000,11F0$'
      )
      expect(data.alarm).to.include({ type: 'GTUPD', code: '100', stage: 1 })
    })
  })
})
