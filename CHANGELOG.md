### 1.11.0 (2026-12-17)

##### New Features

* **command:**
  *  read_firmware_version para el GV75CG (1C, máscara 00181031) ([664d11bc](https://github.com/jaayesta/queclink-parser/commit/664d11bc48df0a35ce738b7bb67c2b9c730749cd))
  *  read_firmware_version también para GV57CG (1C, 00181001) y GV300W (GTRTO 8) ([bc950996](https://github.com/jaayesta/queclink-parser/commit/bc950996ad27dfa320e2745252dae626165a0a2d))
* **gv75cg:**  soporte para el GV75CG (protocolo 7.04) ([ca4013f1](https://github.com/jaayesta/queclink-parser/commit/ca4013f1e4759848f4a1c0aa3bf3d9ed4b0fdb4b))

### 1.10.0 (2026-12-17)

##### New Features

* **command:**  read_firmware_version arma la lectura de versión según el modelo de la cabecera ([4c293d47](https://github.com/jaayesta/queclink-parser/commit/4c293d473bf07302ece70f57dfa6392af475d341))
* **alarm:**  Power_Reason indica en `event` si fue GTPNR (Power_On) o GTPFR (Power_Off) ([023fe622](https://github.com/jaayesta/queclink-parser/commit/023fe622387c1233596854dcdfc8616cce878caa))

#### 1.9.44 (2026-12-04)

##### Bug Fixes

* **gv300w:**  GTVER lee la versión del MCU, como en el GV75W. ([511dd999](https://github.com/jaayesta/queclink-parser/commit/511dd99935cb73b632971e79f1ac2443e1ad7c58))

##### Tests

* **versiones:**  tramas reales de GTATI (GV310LAU, GV58LAU) y GTVER (GV75W, GV300W). ([171b87ec](https://github.com/jaayesta/queclink-parser/commit/171b87ec074be7d82cc405366664a42e12ba3f15))

#### 1.9.43 (2026-12-04)

##### Chores

* **deps:**  resuelve los hallazgos de npm audit (cross-spawn, minimatch y glob) en dependencias de desarrollo. ([f0b4d56b](https://github.com/jaayesta/queclink-parser/commit/f0b4d56b28f581115a10cc3ac241f9e5a368e5fb))

##### New Features

* **versiones:**
  *  protocolVersion con major, minor y name; version no cambia. ([7b28020a](https://github.com/jaayesta/queclink-parser/commit/7b28020a103c0b1074b66237e907ef1b4887b09f))
  *  GTATI en GV310LAU, GV58LAU y GV57CG; GTVER en GV75W y GV300W; versiones con major, minor y name. ([eedce1be](https://github.com/jaayesta/queclink-parser/commit/eedce1beef2ddba72616913c95461bfd9800a731))
* **can100:**
  *  GTCSN y GTCML en GV310LAU y GV58LAU. ([67f69e70](https://github.com/jaayesta/queclink-parser/commit/67f69e709fc40fd1792b27928ae46efbad621079))
  *  GTCFU y GTCVN en GV310LAU y GV58LAU. ([f0da989f](https://github.com/jaayesta/queclink-parser/commit/f0da989f27bb7b7a6cffd41cf21db83c508ad0a6))
* **fota:**  GTUPD y GTEUD en GV310LAU, GV58LAU, GV30CAU y GV57CG. ([8dafee4f](https://github.com/jaayesta/queclink-parser/commit/8dafee4f1fe45f2853dd442989e85282f53bc507))

##### Tests

* **can100:**
  *  trama real de GTCVN con versión vacía. ([52396fb0](https://github.com/jaayesta/queclink-parser/commit/52396fb02222f9e2098b5705e171299c91a2d7e6))
  *  tramas reales de GTCML y GTCSN; texto de GTCML para lecturas sin estado de sincronización. ([998bfc13](https://github.com/jaayesta/queclink-parser/commit/998bfc137cfa9aa6a817696ff20d859b034da662))

#### 1.9.43 (2026-12-04)

##### New Features

* **versiones:**
  *  protocolVersion con major, minor y name; version no cambia. ([7b28020a](https://github.com/jaayesta/queclink-parser/commit/7b28020a103c0b1074b66237e907ef1b4887b09f))
  *  GTATI en GV310LAU, GV58LAU y GV57CG; GTVER en GV75W y GV300W; versiones con major, minor y name. ([eedce1be](https://github.com/jaayesta/queclink-parser/commit/eedce1beef2ddba72616913c95461bfd9800a731))
* **can100:**
  *  GTCSN y GTCML en GV310LAU y GV58LAU. ([67f69e70](https://github.com/jaayesta/queclink-parser/commit/67f69e709fc40fd1792b27928ae46efbad621079))
  *  GTCFU y GTCVN en GV310LAU y GV58LAU. ([f0da989f](https://github.com/jaayesta/queclink-parser/commit/f0da989f27bb7b7a6cffd41cf21db83c508ad0a6))
* **fota:**  GTUPD y GTEUD en GV310LAU, GV58LAU, GV30CAU y GV57CG. ([8dafee4f](https://github.com/jaayesta/queclink-parser/commit/8dafee4f1fe45f2853dd442989e85282f53bc507))

##### Tests

* **can100:**
  *  trama real de GTCVN con versión vacía. ([52396fb0](https://github.com/jaayesta/queclink-parser/commit/52396fb02222f9e2098b5705e171299c91a2d7e6))
  *  tramas reales de GTCML y GTCSN; texto de GTCML para lecturas sin estado de sincronización. ([998bfc13](https://github.com/jaayesta/queclink-parser/commit/998bfc137cfa9aa6a817696ff20d859b034da662))

#### 1.9.42 (2026-11-03)

##### Chores

* **deps:**  resuelve los hallazgos de npm audit en dependencias de desarrollo. ([e7511286](https://github.com/jaayesta/queclink-parser/commit/e75112867b89eb7ef1ff6698c3cd14648e34941a))

##### New Features

* **choque:**  GTCRD, GTACC, GTCRG y GTCRE en todos los modelos con GTCRA. ([edd4a130](https://github.com/jaayesta/queclink-parser/commit/edd4a130ce132adb73e28440bcbf99095bc98775))
* **gtbaa:**  batería baja de accesorios BLE como alarma propia. ([dbb25b6b](https://github.com/jaayesta/queclink-parser/commit/dbb25b6b65b31437f479e2755f86ddce8f260e90))

##### Bug Fixes

* **can:**  los testigos del tablero en 0000 se informan apagados, no como null. ([58935774](https://github.com/jaayesta/queclink-parser/commit/58935774895011003247d4ea2c950c5628a83e4b))

#### 1.9.41 (2026-10-08)

##### New Features

* **multipunto:**  FRI/ERI con varios puntos usan el más reciente como punto principal. ([c0e476f7](https://github.com/jaayesta/queclink-parser/commit/c0e476f7d2655c165e9a33a7bea02a47565ec4cb))

##### Bug Fixes

* **textos:**  se completan mensajes y detalles de alarmas según los manuales. ([fa120e28](https://github.com/jaayesta/queclink-parser/commit/fa120e2865676fce383469530d52df5a13c39368))
* **gtais:**  status de GTAIS/GTMAI compara el tipo de reporte como número. ([0e53ca8c](https://github.com/jaayesta/queclink-parser/commit/0e53ca8c3a07f8468fdd534268c851582da3bee6))
* **gv30cau:**  GTDIS informa la entrada digital 1 como entrada 2. ([6441f2d9](https://github.com/jaayesta/queclink-parser/commit/6441f2d9bf11da110bd0c1afaf5dd23281b35a96))
* **gtinf:**  se corrigen entradas, salidas, calidad GSM y carga en GTINF. ([984217a3](https://github.com/jaayesta/queclink-parser/commit/984217a35dc5917d0313d43d5e2467a59b063cec))
* **can:**  se corrige el bloque GSM del GTCAN cuando no viene el bloque GNSS. ([e9991694](https://github.com/jaayesta/queclink-parser/commit/e9991694d07b76ecfe717d95fe73033ff4fb2e2d))
* **gtsvr:**  GTSVR ya no lee kilometraje ni horómetro en GV310LAU y GV58LAU. ([302c4722](https://github.com/jaayesta/queclink-parser/commit/302c4722322f9e97726ea236ed7dcd05ce79e8b6))
* **gtida:**  se corrige el tipo de reporte de IDA en GV310LAU y GV58LAU. ([bd0733e2](https://github.com/jaayesta/queclink-parser/commit/bd0733e21feecc1ac495a7c3936ffa3f006936d4))

#### 1.9.40 (2026-10-07)

##### Bug Fixes

* **charge:**  se omite status.charge cuando GTFRI/GTERI no trae voltaje externo. ([df3f3f2a](https://github.com/jaayesta/queclink-parser/commit/df3f3f2a864717ae80e9e606cbeb9e35752ead0c))
* **gtinf:**  se corrige el tipo de red y la señal en GV310LAU, GV58LAU y GV30CAU. ([85c96cb3](https://github.com/jaayesta/queclink-parser/commit/85c96cb36394ec0499f35c06405db93d6dcfb95a))
* **hourmeter:**  se convierte a horas el horómetro de GTIGN/GTIGF (GV58LAU) y GTVGN/GTVGF (GV310LAU, GV30CAU). ([0b5177bb](https://github.com/jaayesta/queclink-parser/commit/0b5177bb67c55c15d0d38bb5792a58a2830f7c79))
*  se corrigen caídas del parser en GTERI con 1-wire y CAN, GTTMP y accesorios BLE. ([650d1c71](https://github.com/jaayesta/queclink-parser/commit/650d1c71b210e75c24c65451bbea7a11beeb72a4))
* **can:**  se corrige la decodificación de consumo, tacógrafo, indicadores, luces y puertas. ([36e9582d](https://github.com/jaayesta/queclink-parser/commit/36e9582dbc773c1522c5c3c4a1c66b4e6f61176c))

#### 1.9.39 (2026-10-02)

##### New Features

* **gtscs:**  se parsea estado de autocalibración del acelerómetro. ([c80d50e7](https://github.com/jaayesta/queclink-parser/commit/c80d50e746842d300dfbfe2c660ee7636fcccef8))

##### Bug Fixes

* **gtscs:**  se agregan hdop, speed y gpsStatus en null. ([8ce41668](https://github.com/jaayesta/queclink-parser/commit/8ce4166898c3397e03b31f580257a7b676a85599))

#### 1.9.38 (2026-09-25)

##### Bug Fixes

* **ble:**  GTBAA de relay informa error cuando el equipo no llega al relay. ([8c2a5dba](https://github.com/jaayesta/queclink-parser/commit/8c2a5dbad400dedc2e6dc472e37bd7d530337edb))

#### 1.9.37 (2026-09-24)

##### Bug Fixes

* **parser:**
  *  se corrigen satélites en reportes multipunto y datos de GV30CAU. ([531fd217](https://github.com/jaayesta/queclink-parser/commit/531fd217e55a2eb7a5279599f3a1eb6da99bb385))
  *  se corrigen crashes y campos mal parseados. ([31dcb02d](https://github.com/jaayesta/queclink-parser/commit/31dcb02d0ac187b1cf20c384dd43735aaec6bb68))
* **config:**  se obtiene nombre de config por contenido y no por índice fijo. ([e4d5aec8](https://github.com/jaayesta/queclink-parser/commit/e4d5aec880cc3320ef191b809ab768588e64e589))

#### 1.9.36 (2026-09-15)

##### Bug Fixes

* **action:**  se corrige instrucción para activar salida digital. ([94de63bd](https://github.com/jaayesta/queclink-parser/commit/94de63bd3ea4585b633b2867ca710ccd43c12229))

#### 1.9.35 (2026-09-10)

##### Bug Fixes

* **gv30cau:**  se agrega soporte a 1_on|off ([a74268f7](https://github.com/jaayesta/queclink-parser/commit/a74268f7bdd123601ee5919ed7a69023285a941c))

#### 1.9.34 (2026-08-07)

##### Bug Fixes

* **patterns:**  match binary payloads with line terminators ([c7790e59](https://github.com/jaayesta/queclink-parser/commit/c7790e595833223cab10e4bc1c21da7df0067bc8))

#### 1.9.33 (2026-07-08)

##### Bug Fixes

* **gv30cau:**  se agrega nuevo protocolo detectado. ([996b00a6](https://github.com/jaayesta/queclink-parser/commit/996b00a60d19fd2d7f76d456d6eb699a930f82c7))

#### 1.9.33 (2026-07-08)

##### Bug Fixes

* **gv30cau:**  se agrega nuevo protocolo detectado. ([996b00a6](https://github.com/jaayesta/queclink-parser/commit/996b00a60d19fd2d7f76d456d6eb699a930f82c7))

#### 1.9.32 (2026-07-07)

##### New Features

* **gv30cau:**  se agrega soporte al GV30CAU ([7b72b07b](https://github.com/jaayesta/queclink-parser/commit/7b72b07b19ea61e5711a9bef37a8b3040eab6a8b))

##### Bug Fixes

* **sos:**  se corrige alarma SOS BLE. ([1c5733d0](https://github.com/jaayesta/queclink-parser/commit/1c5733d04e7def6a3fa0751937fc61fd1612c844))

#### 1.9.31 (2026-05-07)

##### Chores

* **dev:**  upgrade dev dependencies and fix vulnerabilities ([625a66a5](https://github.com/jaayesta/queclink-parser/commit/625a66a5a84a076527e3f5c773d2711336e8ab36))

##### New Features

* **node22:**  se actualiza el proyecto a node 22 ([a07c3c42](https://github.com/jaayesta/queclink-parser/commit/a07c3c423aa8c671ddc4f521ded7d8c5bb785117))
* **pnr:**  se agrega motivo del reinicio. ([225f5fce](https://github.com/jaayesta/queclink-parser/commit/225f5fce94f0618cf99ad7b3fe56a1bdfe18877e))

##### Bug Fixes

* **readme:**  se actualiza documentación ([08f5e033](https://github.com/jaayesta/queclink-parser/commit/08f5e033464827d7f6b6becad59077331e78a39a))

#### 1.9.29 (2026-03-20)

##### Bug Fixes

* **config:**  se corrige status en consulta de configuración. ([75e29aa1](https://github.com/jaayesta/queclink-parser/commit/75e29aa185dd6002b0d2fd5c6fb3e1dadbbe6dd8))

#### 1.9.28 (2026-03-17)

##### Bug Fixes

* **gl533cg:**  se agrega campo en alarma PNR y se modifican mensajes. ([dd10d272](https://github.com/jaayesta/queclink-parser/commit/dd10d2721d08d87e5275b7a617ac305a3a901ae6))

#### 1.9.27 (2026-03-16)

##### Bug Fixes

* **hbe:**
  *  se corrige unidad de medida de duración del evento ([6ef963a2](https://github.com/jaayesta/queclink-parser/commit/6ef963a27ddcfce95a46573d413723f258fdff6c))
  *  se corrige duración del evento ([2761d04b](https://github.com/jaayesta/queclink-parser/commit/2761d04bd5eb6e327f981f7a57e836b93ac7dbf6))

#### 1.9.26 (2026-03-13)

##### New Features

* **gl533cg:**  se agrega soporte a instrucciones para GL533CG. ([fd859239](https://github.com/jaayesta/queclink-parser/commit/fd859239b0266f83a926cbbeca8aed94df07f42c))
* **gv350ceu:**  se agrega soporte para GV350CEU. ([40a1d8e5](https://github.com/jaayesta/queclink-parser/commit/40a1d8e542cf3d3b81e919bd45a310d11511c63d))

##### Bug Fixes

* **gtalm:**
  *  se corrige indexado para comandos de lectura ([2163bcd8](https://github.com/jaayesta/queclink-parser/commit/2163bcd824c3dd41d53fd52a73638709c4bd503a))
  *  se cambia status por siglas de config leída. ([c391f088](https://github.com/jaayesta/queclink-parser/commit/c391f0882cd5f6fdc21d8536c86ac9508b99c300))
* **bid:**  se corrige lógica en evento GTBID ([1e5d0098](https://github.com/jaayesta/queclink-parser/commit/1e5d0098f16ce65488dda8d3d80f3261cd4af278))

#### 1.9.25 (2026-03-12)

##### Bug Fixes

* **hbe:**  se quita velocidad en mensaje HBE. ([b90ffe67](https://github.com/jaayesta/queclink-parser/commit/b90ffe6701b0fdbed09a54aeff1620ee9a86eee5))

#### 1.9.24 (2026-03-12)

##### Bug Fixes

* **messages:**  se corrige mensaje para HBE ([b5abf3c4](https://github.com/jaayesta/queclink-parser/commit/b5abf3c4fec9b5802044a8daf8cd01fcd6c17171))

#### 1.9.23 (2026-03-11)

##### Bug Fixes

* **gitignore:**  add npmrc to gitignore ([8378927b](https://github.com/jaayesta/queclink-parser/commit/8378927b875ffd6d5df7923911ab23545eaf3dca))
* **gl533cg:**
  *  se corrige eventCode para SVR ([843e9ac8](https://github.com/jaayesta/queclink-parser/commit/843e9ac8bf8251c72ab4f88806c363cdd54cb202))
  *  se mejora evento de encendido ([df2b8d39](https://github.com/jaayesta/queclink-parser/commit/df2b8d3968e37a0ecc83b56fa1dbc513fe5ddab6))
* **hbe:**
  *  se agrega detalle en mensaje HBE ([68b36a3c](https://github.com/jaayesta/queclink-parser/commit/68b36a3c4dd5fc4d2a1d56aa8362a0e61eb8e27b))
  *  se agrega más data al evento HBE ([c2e07f03](https://github.com/jaayesta/queclink-parser/commit/c2e07f03907ad8f41bf62b4cab1e3d4d7c003e51))
* **example:**  example file untracked ([50b2dc1a](https://github.com/jaayesta/queclink-parser/commit/50b2dc1af893c986be4e7a8d78531f8a494dd321))
* **rto:**  Se agrega soporte a RTOs de GL533CG ([7a673bf3](https://github.com/jaayesta/queclink-parser/commit/7a673bf3bd36484c2658cff2d80f2087c323ee89))
* **inputCharge:**  se pasa campo a null cuando no hay data que agregar. ([836cc537](https://github.com/jaayesta/queclink-parser/commit/836cc5370672f8938d75d2011be2ad31d1834d5b))

#### 1.9.23 (2026-03-03)

#### 1.9.22 (2026-03-03)

##### New Features

* **nack:**  se soportan comandos NACK para Queclink. ([b3394bd8](https://github.com/jaayesta/queclink-parser/commit/b3394bd861b513f86d1c83568bb39bcb22c30467))
* **ack:**  se soporta la recepción de ACK ASCII para GL533CG. ([5768c23a](https://github.com/jaayesta/queclink-parser/commit/5768c23a2a6e8b445679db0cfb88a645e6251096))
* **gl533cg:**  se agrega soporte a GL533CG ([7a8186b8](https://github.com/jaayesta/queclink-parser/commit/7a8186b8805c9658aa49d3ed379ed6ecfebe7064))
* **hex:**  se agrega soporte a data hexadecimal ([3a5af90d](https://github.com/jaayesta/queclink-parser/commit/3a5af90d731c130e0fc87af048d82d90ac4278a6))

##### Bug Fixes

* **list:**  lint error fixed ([5c5d87d6](https://github.com/jaayesta/queclink-parser/commit/5c5d87d6529e00673f058e33963e832bc5041fc4))
* **pgl533cg:**  se corrige argumentos de parser. ([04bdb006](https://github.com/jaayesta/queclink-parser/commit/04bdb006cdb42f86156408b384b119b1399bebb0))
* **isHex:**  se corrige criterio para parsear data hexadecimal. ([064866dc](https://github.com/jaayesta/queclink-parser/commit/064866dc37e2945f5245254d5b37f1d49c3ab5d8))
* **hex:**  se corrige soporte a GL533CG hexadecimal ([98bc782b](https://github.com/jaayesta/queclink-parser/commit/98bc782b5dd66e319511f3c7ea91861c7777b819))
* **beaconModels:**  se agrega WID330 ([43181686](https://github.com/jaayesta/queclink-parser/commit/43181686f310ec4e85b47fe824036365dd16b6b0))

#### 1.9.21 (2026-03-03)

##### New Features

* **nack:**  se soportan comandos NACK para Queclink. ([b3394bd8](https://github.com/jaayesta/queclink-parser/commit/b3394bd861b513f86d1c83568bb39bcb22c30467))
* **ack:**  se soporta la recepción de ACK ASCII para GL533CG. ([5768c23a](https://github.com/jaayesta/queclink-parser/commit/5768c23a2a6e8b445679db0cfb88a645e6251096))
* **gl533cg:**  se agrega soporte a GL533CG ([7a8186b8](https://github.com/jaayesta/queclink-parser/commit/7a8186b8805c9658aa49d3ed379ed6ecfebe7064))
* **hex:**  se agrega soporte a data hexadecimal ([3a5af90d](https://github.com/jaayesta/queclink-parser/commit/3a5af90d731c130e0fc87af048d82d90ac4278a6))

##### Bug Fixes

* **list:**  lint error fixed ([5c5d87d6](https://github.com/jaayesta/queclink-parser/commit/5c5d87d6529e00673f058e33963e832bc5041fc4))
* **pgl533cg:**  se corrige argumentos de parser. ([04bdb006](https://github.com/jaayesta/queclink-parser/commit/04bdb006cdb42f86156408b384b119b1399bebb0))
* **isHex:**  se corrige criterio para parsear data hexadecimal. ([064866dc](https://github.com/jaayesta/queclink-parser/commit/064866dc37e2945f5245254d5b37f1d49c3ab5d8))
* **hex:**  se corrige soporte a GL533CG hexadecimal ([98bc782b](https://github.com/jaayesta/queclink-parser/commit/98bc782b5dd66e319511f3c7ea91861c7777b819))
* **beaconModels:**  se agrega WID330 ([43181686](https://github.com/jaayesta/queclink-parser/commit/43181686f310ec4e85b47fe824036365dd16b6b0))

#### 1.9.20 (2026-03-03)

##### New Features

* **nack:**  se soportan comandos NACK para Queclink. ([b3394bd8](https://github.com/jaayesta/queclink-parser/commit/b3394bd861b513f86d1c83568bb39bcb22c30467))
* **ack:**  se soporta la recepción de ACK ASCII para GL533CG. ([5768c23a](https://github.com/jaayesta/queclink-parser/commit/5768c23a2a6e8b445679db0cfb88a645e6251096))
* **gl533cg:**  se agrega soporte a GL533CG ([7a8186b8](https://github.com/jaayesta/queclink-parser/commit/7a8186b8805c9658aa49d3ed379ed6ecfebe7064))
* **hex:**  se agrega soporte a data hexadecimal ([3a5af90d](https://github.com/jaayesta/queclink-parser/commit/3a5af90d731c130e0fc87af048d82d90ac4278a6))

##### Bug Fixes

* **list:**  lint error fixed ([5c5d87d6](https://github.com/jaayesta/queclink-parser/commit/5c5d87d6529e00673f058e33963e832bc5041fc4))
* **pgl533cg:**  se corrige argumentos de parser. ([04bdb006](https://github.com/jaayesta/queclink-parser/commit/04bdb006cdb42f86156408b384b119b1399bebb0))
* **isHex:**  se corrige criterio para parsear data hexadecimal. ([064866dc](https://github.com/jaayesta/queclink-parser/commit/064866dc37e2945f5245254d5b37f1d49c3ab5d8))
* **hex:**  se corrige soporte a GL533CG hexadecimal ([98bc782b](https://github.com/jaayesta/queclink-parser/commit/98bc782b5dd66e319511f3c7ea91861c7777b819))
* **beaconModels:**  se agrega WID330 ([43181686](https://github.com/jaayesta/queclink-parser/commit/43181686f310ec4e85b47fe824036365dd16b6b0))

#### 1.9.19 (2025-10-27)

##### Bug Fixes

* **GTBID:**
  *  se corrige dato sin precencia de <beacon Data> en GV58LAU ([fa52eba0](https://github.com/jaayesta/queclink-parser/commit/fa52eba014c77564f38c170923984646773f1854))
  *  se corrige dato sin precencia de <beacon Data> ([c8b2344a](https://github.com/jaayesta/queclink-parser/commit/c8b2344a74199fefe6b1c8bce06b94e01081b95e))
* **canbus:**
  *  se verifica para GTCAN y GTERI ([af7ea88b](https://github.com/jaayesta/queclink-parser/commit/af7ea88b41167aaab4fcf6eb9ccbcaf05c71cdab))
  *  se corrige lógica para obtención de velocidad en GTERI con CAN100 ([9a6971b7](https://github.com/jaayesta/queclink-parser/commit/9a6971b71576a6e0b59b29ff869ed09b954d799c))
  *  se corrige indexación para speed y rpm ([81995527](https://github.com/jaayesta/queclink-parser/commit/8199552714975aefd7137fb57e4897995b36ab7a))

#### 1.9.18 (2025-10-13)

##### Bug Fixes

* **can:**
  *  se corrige indexación para GTERI sin datos CANbus ([2f80889d](https://github.com/jaayesta/queclink-parser/commit/2f80889de3d2d0adf77989ad37d9f336eb72a316))
  *  se adapta parser de GTERI con CANbus para FW12 ([20c6deee](https://github.com/jaayesta/queclink-parser/commit/20c6deeea2a688d0d1902eea69d448eb17bb064c))
  *  se corrige parser para GTERI con CANbus. ([a4aa7e68](https://github.com/jaayesta/queclink-parser/commit/a4aa7e689a9a36cae14c327568387dcded7c9ed3))
  *  se corrige parser para GTCAN. ([d1c72161](https://github.com/jaayesta/queclink-parser/commit/d1c721615f313d5fab1aaaff3766a37ac334dde0))
* **canbus:**  asignación de odometro, horometro y velocidad dependen de comunicationOk ([6749610b](https://github.com/jaayesta/queclink-parser/commit/6749610beda92e671629a5b7b2f909c0a3a980b7))

#### 1.9.17 (2025-09-22)

##### New Features

* **getAlarm:**  add handling for SOS button press event ([b39d687d](https://github.com/jaayesta/queclink-parser/commit/b39d687df059e467fa71bae887ac195e3189c6aa))

#### 1.9.16 (2025-09-03)

##### New Features

* **createDefaultOut:**  se agrega función para componer GTOUT de forma eficiente. ([b65bcc61](https://github.com/jaayesta/queclink-parser/commit/b65bcc6188f78ab7156e67f00c636c9504296b4d))
* **dosReport:**  se agrega soporte a reporte DOS en GTOUT. ([158d2e4b](https://github.com/jaayesta/queclink-parser/commit/158d2e4b79acdae6407fc214e48f95c12d57b657))
* **fw11:**  se agrega soporte a FW 11 ([3b91541d](https://github.com/jaayesta/queclink-parser/commit/3b91541dbe53803eb91c1512e51250714e5cd109))

##### Bug Fixes

* **can:**  se corrige parseo de GTERI cuando <CANbus report mask> es 0. ([b817fa2f](https://github.com/jaayesta/queclink-parser/commit/b817fa2f533575e7b6b4bfa487cf0bd2c1e439b4))
* **logs:**  se eliminan logs no requeridos. ([34cb15a7](https://github.com/jaayesta/queclink-parser/commit/34cb15a750fd99e2fbd62216cdf079f5de3b0e5e))
* **dis:**  se agrega gv58lau en soporte para cambio de entradas digitales ([c0c43a99](https://github.com/jaayesta/queclink-parser/commit/c0c43a991c3817f7a25e22ae5c46d86d6a0cd4d1))
* **310lau:**  cambios menores en comentarios y ejemplos ([aeacc58a](https://github.com/jaayesta/queclink-parser/commit/aeacc58aa6c58d98347b73c15cf78cfd1ab0fba0))
* **alarm:**  se quita SOS de entrada análoga 2 ([f4cd28f3](https://github.com/jaayesta/queclink-parser/commit/f4cd28f3b4a735d66e34a8904518ef10da801c2f))

#### 1.9.15 (2025-03-11)

##### New Features

* **tirepressure:**  se incorpora presión de ntco en PSI e interpretación de rawData BLE ([a263d70f](https://github.com/jaayesta/queclink-parser/commit/a263d70f1b2a358ed2cdcd414ad445e5f158f16c))
* **rf433:**  started support for RF433 devices ([2f4f5d9b](https://github.com/jaayesta/queclink-parser/commit/2f4f5d9bf680be49e52c7f931430bae80a905d74))

##### Bug Fixes

* **messages:**  se actualiza mensaje en ACK BTS ([1307d12f](https://github.com/jaayesta/queclink-parser/commit/1307d12f07922d1dfc4870b348126adaf92bb2d8))
* **tirepressure:**
  *  se quita linea de debug ([91794b17](https://github.com/jaayesta/queclink-parser/commit/91794b17672298ec754ff22ab7d78425aaf5a801))
  *  alarma de presión en PSI ([3f7262c1](https://github.com/jaayesta/queclink-parser/commit/3f7262c1b984b4899fb612b3d8c3498341191a95))

#### 1.9.14 (2025-01-27)

##### New Features

* **WID310:**  se agrega soporte para WID310 en reporte ERI ([1631319c](https://github.com/jaayesta/queclink-parser/commit/1631319c827f633cbb1ef61298f5f83ac19098b8))
* **temp:**  se agrega alarma de temperatura para dispositivos BLE ([d45f73b9](https://github.com/jaayesta/queclink-parser/commit/d45f73b996e8e861be9e8f10a36b886a03e38d66))
* **bleData:**  se cambia la forma de obtener datos de bluetooth por ERI ([f6ef1f22](https://github.com/jaayesta/queclink-parser/commit/f6ef1f2258b2562dde79974e306b35d1728a9b8c))
* **bleAlarms:**  se agregan alarmas BLE ([abfc04a4](https://github.com/jaayesta/queclink-parser/commit/abfc04a464980a5580b982af252f338b4dde2625))

##### Bug Fixes

* **eri:**
  *  se corrigen problemas de indexación pendientes BLE para reporte ERI ([460a53bd](https://github.com/jaayesta/queclink-parser/commit/460a53bd6b2fd3f4439534f5d1620fbeccff9ce7))
  *  se corrigen problemas de indexación BLE para reporte ERI ([a2b978f8](https://github.com/jaayesta/queclink-parser/commit/a2b978f8e0de62fbfe5076bf5a2a675e1f2b0412))
* **BAA:**
  *  se corrige error en el indexado de reporte GTBAA para GV310LAU ([344fb52f](https://github.com/jaayesta/queclink-parser/commit/344fb52f90317f2e3f73ecdb59564a2a30d6dc80))
  *  se corrige error en el indexado de reporte GTBAA para GV58LAU ([8aac88c1](https://github.com/jaayesta/queclink-parser/commit/8aac88c11e676e6a9c6c3fe7c97f7fc4860f9463))
* **log:**  se elimina console log del código ([3ee79e0a](https://github.com/jaayesta/queclink-parser/commit/3ee79e0a915c59aef42e486c2eff61eba876b608))

#### 1.9.13 (2024-11-27)

##### New Features

* **dos:**  se agrega comando para salidas digitales GV58LAU y GV57CG ([d0cf801b](https://github.com/jaayesta/queclink-parser/commit/d0cf801bd0bdc90da29c94d7341b72249b0d006d))
* **gv310lau:**  se agrega Hdop, Vdop y Ddop ([23fa674c](https://github.com/jaayesta/queclink-parser/commit/23fa674c1c6cb41a9f6bc978d69ec58a7e5b3a83))

##### Bug Fixes

* **options:**
  *  se incluye llamada a nuevos verificadores de <position append mask> ([c9277a89](https://github.com/jaayesta/queclink-parser/commit/c9277a89e9bcb8aa87315d4a70310a088d1da6a1))
  *  se modifica la lógica para <position append mask> ([2e493c2a](https://github.com/jaayesta/queclink-parser/commit/2e493c2a0b21a971027fa44a4f94dbea5e733795))
* **canbus:**  medida de adblueLevel ([ae0e6c4b](https://github.com/jaayesta/queclink-parser/commit/ae0e6c4bbfada75f30eb87cad7b9b68335c0a6aa))
* **mcc:**  se agrega default ([346ddbd4](https://github.com/jaayesta/queclink-parser/commit/346ddbd4a9a42e53aae7a7ee30564d4be1fd42da))
* **input:**  cambio de indice binario. ([b10bc367](https://github.com/jaayesta/queclink-parser/commit/b10bc367987af77c5fed2e1c0b51c7832dba0901))

##### Tests

* **gv58lau:**  pruebas ([1ad0a8c0](https://github.com/jaayesta/queclink-parser/commit/1ad0a8c04e3c6297eae8840f58992e375310cb9b))

#### 1.9.12 (2024-10-14)

##### New Features

* **can:**  added adBlueLevelUnit ([cfc663c8](https://github.com/jaayesta/queclink-parser/commit/cfc663c8339dadc6e36750019c7d881007942a45))

##### Bug Fixes

* **gv58lau:**  digital inputs ([bb78b299](https://github.com/jaayesta/queclink-parser/commit/bb78b29970fa016571d93fd9c1959c73804d294a))
* **canbus:**  new can index consider ac100 or digitFuelSensor data ([b0e9d23e](https://github.com/jaayesta/queclink-parser/commit/b0e9d23e69e9ffacddf0b76cc3a4d04523598ebe))
* **can:**
  *  evaluation for parsedData ([3427d98f](https://github.com/jaayesta/queclink-parser/commit/3427d98f85d273a262dc076c4b36cb88e51c3b54))
  *  typo ([08408de4](https://github.com/jaayesta/queclink-parser/commit/08408de4d52d38f8cd280736ff7d821303c5e756))

##### Tests

* **can:**  test for database when can data exists ([424e28c6](https://github.com/jaayesta/queclink-parser/commit/424e28c63c39d6d3e6a4335d9f9b79c83d574b68))

#### 1.9.11 (2024-10-09)

##### New Features

* **can:**  added units of measurement ([7ff59418](https://github.com/jaayesta/queclink-parser/commit/7ff594187491dcaf8c5f2aa690218363ebbba2c6))

##### Bug Fixes

* **can:**  fix index error for externalData in ERI ([f71b874c](https://github.com/jaayesta/queclink-parser/commit/f71b874cd0c2ead80d9cdeae5be3c5408fb6c99b))

#### 1.9.10 (2024-10-08)

##### New Features

* **canbus:**  can data from ERI report and others ([8f590b6b](https://github.com/jaayesta/queclink-parser/commit/8f590b6bf35588a01c703c93a71f78b37b4cb1ac))

#### 1.9.9 (2024-10-04)

##### Bug Fixes

* **input:**  fix gv57cg input bits ([35d4199e](https://github.com/jaayesta/queclink-parser/commit/35d4199e1ff7236cdf48ccf8ad965c08df6599a7))

#### 1.9.8 (2024-10-04)

##### New Features

* **hbe:**  added xyz report for Harsh_Behavior alarm. ([403e0d10](https://github.com/jaayesta/queclink-parser/commit/403e0d10c5868fbb359f923b758951693dfceb78))
* **gv57cg:**  added support for AT+GTDOS command (digital output) ([1137fd31](https://github.com/jaayesta/queclink-parser/commit/1137fd31278ec91bce38d75fb67ae2f74fc4ada1))

##### Bug Fixes

* **gv57cg:**  digital input bit fix in fri command ([d00ec669](https://github.com/jaayesta/queclink-parser/commit/d00ec669c6ec24a115049a1568f1a2c18c3efced))

#### 1.9.7 (2024-09-09)

##### New Features

* **gv57cg:**
  *  deleted support for bluetooth and other unsed reports ([5b42255b](https://github.com/jaayesta/queclink-parser/commit/5b42255b0d9b13814f442e713f96598b01ddceb8))
  *  added support for all reports previously created for other devices. ([4fdc9f0b](https://github.com/jaayesta/queclink-parser/commit/4fdc9f0ba74a86e8fb1905a95beef3f859d3b302))
  *  added support for generic reports and FRI ([45239633](https://github.com/jaayesta/queclink-parser/commit/45239633da47e066a6df834e0041bf7045381daf))
  *  added support for GV57CG ([065353d8](https://github.com/jaayesta/queclink-parser/commit/065353d8fb5b6aa94b15f90e2671bd0dc45f5a99))
* **mnc:**  decoded mnc data for latam countries ([90cf46b9](https://github.com/jaayesta/queclink-parser/commit/90cf46b9579d059cb511ed588be28b550095ea85))
* **mcc:**  decoded mcc data for latam countries ([11c68559](https://github.com/jaayesta/queclink-parser/commit/11c68559b6359e9095bbf039e8c1e46364e2be30))

##### Bug Fixes

* **gv58lau:**  correction in battery for FRI report ([5de53a5c](https://github.com/jaayesta/queclink-parser/commit/5de53a5c36fcc0d57ccc2d7f8cce6dc7c781a6ee))
* **messages:**  change message for DOG report ([4d3fe156](https://github.com/jaayesta/queclink-parser/commit/4d3fe156ee1ca663f873fb93e4ff01f607791aab))
* **gv300w:**  added PNR and PFR alarms ([5e6e7e91](https://github.com/jaayesta/queclink-parser/commit/5e6e7e91f25b4d009b0168bb25fb8ef8ed3e6c29))

#### 1.9.6 (2024-05-02)

#### 1.9.5 (2024-05-02)

##### Bug Fixes

* **gv58lau:**  device battery and bt relay status fixed ([2d54419d](https://github.com/jaayesta/queclink-parser/commit/2d54419d7569854bcf2acb691377e188799bc701))

#### 1.9.4 (2024-04-26)

#### 1.9.3 (2024-04-26)

#### 1.9.2 (2024-04-26)

##### Bug Fixes

* **replace:**  fix some event parse ([35b00fb2](https://github.com/jaayesta/queclink-parser/commit/35b00fb29f461e88f0337584067732962e24e252))
* **gv310lau:**
  *  change elements in BT relay info for ERI report ([1ee49db7](https://github.com/jaayesta/queclink-parser/commit/1ee49db79e9d4bb97dda8feb388d886432d3f91b))
  *  fix message for bt relay in BAA report ([09f9c33e](https://github.com/jaayesta/queclink-parser/commit/09f9c33e8b2817fbc5ee3868a8d441c1f5865a37))
  *  change in index offset when raw includes satellites count. ([cbae5db9](https://github.com/jaayesta/queclink-parser/commit/cbae5db981859654210b713ffdcf27a8496ce68a))

#### 1.9.1 (2024-03-13)

#### 1.8.6 (2024-03-13)

##### New Features

* **gv300w:**  added field moreData when number > 1 ([389bb1ba](https://github.com/jaayesta/queclink-parser/commit/389bb1ba2cd48806635600a9964f09581fbb8f22))
* **moreData:**  new field in case that number > 1 ([c507ec67](https://github.com/jaayesta/queclink-parser/commit/c507ec677ce3c79c77d1f7c5ea712d530398cddb))
* **clean:**  cleaned unused reports ([8e395f0d](https://github.com/jaayesta/queclink-parser/commit/8e395f0d97a90d3bbe005e356f04144b87ce6452))
* **ble-info:**  added info for BID and ERI reports ([8288af44](https://github.com/jaayesta/queclink-parser/commit/8288af44b00cc9e268f6191132f6e56d47ebe7bf))
* **bluetooth:**  added some bluetooth functions ([25468239](https://github.com/jaayesta/queclink-parser/commit/25468239b46185179e0c3f1f6551bbb72ed50bfa))
* **events:**  added support to common events and notificartions ([3dfe8a35](https://github.com/jaayesta/queclink-parser/commit/3dfe8a35eb603df48bd77d75f7b7e43aac7f544d))
* **resp:**  added  FRI messages (incomplete ERI) ([3af3c01c](https://github.com/jaayesta/queclink-parser/commit/3af3c01c2cc048b7d41d504a3cbf7e610f158636))
* **gv58lau:**  added position related report ([4c84715d](https://github.com/jaayesta/queclink-parser/commit/4c84715d9d5404502d8020f8a1983a2f98653281))
* **new-device:**  added GV58LAU ([66a97c78](https://github.com/jaayesta/queclink-parser/commit/66a97c789cefbc5ea9facc0830269d271953cf14))

##### Bug Fixes

* **test:**  fix jamming test ([c41ac059](https://github.com/jaayesta/queclink-parser/commit/c41ac059ddffa19bea1768af0e6e349041d789f5))
* **HBE:**  added status and modified type ([48debc9b](https://github.com/jaayesta/queclink-parser/commit/48debc9b79ba571fd81bc09d38591dc2bfda7c66))
* **bluetooth-id:**  correction in data ([ac4f3585](https://github.com/jaayesta/queclink-parser/commit/ac4f3585ed009c4dd90ebf6cc8a9c0263d37b4df))
* **position:**  added support for multiple points ([aeb4617f](https://github.com/jaayesta/queclink-parser/commit/aeb4617f1c7dd4eb30e572039fd09b5dcbc5ef8e))
* **messages:**
  *  corrected PNR and PFR texts ([f4af5d6f](https://github.com/jaayesta/queclink-parser/commit/f4af5d6f8bd7d4c8ae117ed57edd8689055be74b))
  *  understandable messages for PNR and PFR ([630a381e](https://github.com/jaayesta/queclink-parser/commit/630a381e94bfdfbb066c5f170feb4529d7b34741))
* **GV310LAU:**  some corrections ([52dde926](https://github.com/jaayesta/queclink-parser/commit/52dde92661c49a1d1a9b1803fbd0bcc8287a7632))
* **bluetooth:**  added BT data to main bluetooth info for BAA ([24b6c236](https://github.com/jaayesta/queclink-parser/commit/24b6c236bf5d23feae763101a11c7234e0a26eb6))
* **gv310lau:**  correction in coordinates for BCS and BDS messages ([386e634c](https://github.com/jaayesta/queclink-parser/commit/386e634c37ec4b8f61c0ad0f596532dbffb3aa7a))

#### 1.8.5 (2024-01-11)

#### 1.8.4 (2024-01-11)

##### Bug Fixes

* **replace:**  new 'replace' deleted in utils. ([37598dfc](https://github.com/jaayesta/queclink-parser/commit/37598dfc8017fbbf8d0ea2ed40228c3f31408f7e))

#### 1.8.3 (2024-01-08)

#### 1.8.2 (2024-01-08)

#### 1.8.1 (2024-01-08)

### 1.8.0 (2024-01-08)

### 1.6.0 (2024-01-08)

##### New Features

* **GV310LAU:**
  *  support for new CAN message ([740b9766](https://github.com/jaayesta/queclink-parser/commit/740b9766fc316a2190628d9567912e77881a77d6))
  *  support CRD & ACC message ([96ad6b97](https://github.com/jaayesta/queclink-parser/commit/96ad6b97b6b8aace45c1975fdfddd2faf6b28bd0))
  *  support CRG message ([97535bfc](https://github.com/jaayesta/queclink-parser/commit/97535bfcdbeed0806916f5b7bda694baacafdeec))
  *  support AVC message ([5da24cbd](https://github.com/jaayesta/queclink-parser/commit/5da24cbd4cf74454a6a11273f51fac7d801f4d1c))
  *  support DOM message ([556d4094](https://github.com/jaayesta/queclink-parser/commit/556d409475e594758ea2b9d9485ea3c5552b79e9))
  *  support AUR message ([8ee6ea25](https://github.com/jaayesta/queclink-parser/commit/8ee6ea25401c15d986d35e8d085118238ccbd329))
  *  support for new ASC & HBE message ([c2e9d7bc](https://github.com/jaayesta/queclink-parser/commit/c2e9d7bc3279deda612979508cbbf20ed6685137))
  *  support for new WPB message and corrections ([af2e8968](https://github.com/jaayesta/queclink-parser/commit/af2e89682aa5b1b6f4efcf51c7dcc0ebde83e5b8))
  *  support for new LBA message ([62bdd3a0](https://github.com/jaayesta/queclink-parser/commit/62bdd3a050b2dbf8f977e49e1b5642508d7b68d3))
  *  support for new GTSVR message ([e0f702c9](https://github.com/jaayesta/queclink-parser/commit/e0f702c9249859fa29f3d5821fa957bd00e995a9))
  *  support for new GTPNR message ([cf332566](https://github.com/jaayesta/queclink-parser/commit/cf332566b7d067b29335115e553460889de5ee15))
  *  support for GTPNR and GTPFR ([b116ed25](https://github.com/jaayesta/queclink-parser/commit/b116ed259277b183e270ea200509807941437e9c))
  *  support for GTCLT ([2cc96e2d](https://github.com/jaayesta/queclink-parser/commit/2cc96e2dfd0e363f8dee853a20ae6741691f9e47))
  *  support for GTGSM ([d302a452](https://github.com/jaayesta/queclink-parser/commit/d302a4524f441c159661337883bb00984f388a23))
  *  support for GTVGF ([95acd6be](https://github.com/jaayesta/queclink-parser/commit/95acd6be9fb2130ab859e9aa866f28d107bbd62f))
  *  support for GTVGN ([5c796f14](https://github.com/jaayesta/queclink-parser/commit/5c796f14c9b4fbeeccd7370cd74e77fce9cd2ae9))
  *  support for GTJDR ([5153d32b](https://github.com/jaayesta/queclink-parser/commit/5153d32baa87d3d7e2a7a0b72c1689e13028dc28))
  *  support for GTBID ([f0141dd8](https://github.com/jaayesta/queclink-parser/commit/f0141dd8fb1d0a8671530863913b29e6be21ea85))
  *  support for BT data in GTERI ([84978903](https://github.com/jaayesta/queclink-parser/commit/84978903f4dadbf613cee08695bcb1918697c77c))
  *  support for BT data in GTERI ([1fa5f3d7](https://github.com/jaayesta/queclink-parser/commit/1fa5f3d797744d41c5b9911249acae78a8b129b0))
  *  bluetooth beacon accessory (incomplete) ([09a606fb](https://github.com/jaayesta/queclink-parser/commit/09a606fbb552f6deed8c21f7295c49d602c3dd40))
  *  New BT elements in BCS & BDS ([3fe8ab7b](https://github.com/jaayesta/queclink-parser/commit/3fe8ab7b086c4088467d3b18cea52bbd4efb83fb))
  *  bluetooth accessories ([429fd42b](https://github.com/jaayesta/queclink-parser/commit/429fd42bd91a4ad365d653ec6b26c16c203fec84))
  *  bluetooth accessories (incomplete) ([995d86eb](https://github.com/jaayesta/queclink-parser/commit/995d86eb310cc7e29dc2e0567f8c1972c96c97dd))
  *  bluetooth connected/disconnected ([0550cff1](https://github.com/jaayesta/queclink-parser/commit/0550cff1920d1d64d837ec51222ca05e3f284c89))
  *  parse and messages for CID, CSQ and VER ([8ed00766](https://github.com/jaayesta/queclink-parser/commit/8ed0076695b269023ed1e41a82992ea5ceffc0ea))
  *  parse for GSS, CAN, IDA, DAT, DTT and DOS ([02a0fb4e](https://github.com/jaayesta/queclink-parser/commit/02a0fb4ed0807a106ac8b295856660fafb4d748c))
  *  parse for power, batt, jamming and crash ([efe77794](https://github.com/jaayesta/queclink-parser/commit/efe777941a32184ccee155d7e76ecbcdf1e0589e))
  *  parse for info, EPS and TMP ([7d072fef](https://github.com/jaayesta/queclink-parser/commit/7d072fefbd65e2a1e7f2c0f83b7ecfad73f7d521))
* **GV310L:**  parse for FRI, ERI and INF messages ([2c20aaf1](https://github.com/jaayesta/queclink-parser/commit/2c20aaf16909e2c8f06e267ba73b0ce64e24f958))
* **messages:**
  *  detail in VGL text ([3d33db8b](https://github.com/jaayesta/queclink-parser/commit/3d33db8b52ae4c0306b267e4ac402d66f36a5648))
  *  detail in HBM text ([9b02e5b2](https://github.com/jaayesta/queclink-parser/commit/9b02e5b210051586474a42a16b980ef8b7e1991e))
* **VGL:**  virtual ignition detection ([16e97327](https://github.com/jaayesta/queclink-parser/commit/16e973277c00cac55f20e3eb4726b4b380c403ef))
* **dog:**  get reason for device reboot ([8b4cec14](https://github.com/jaayesta/queclink-parser/commit/8b4cec1467a63eabcaf462ccca831b34501410bc))

##### Bug Fixes

* **test:**  fix alarm test ([2c7abfd2](https://github.com/jaayesta/queclink-parser/commit/2c7abfd2225e66a180e3a9cbcac2540b3e81da80))
* **conflict:**  fix last merge conflicts ([cee2ffd2](https://github.com/jaayesta/queclink-parser/commit/cee2ffd2afa6bfc5bab36a6a1d0e1b539c7b52a8))
* **GV310LAU:**  CAN message ([2a07a396](https://github.com/jaayesta/queclink-parser/commit/2a07a3960a43d71618ba94a731aac64dfe3f0234))
* **GTCLT:**  line with error ([377cff09](https://github.com/jaayesta/queclink-parser/commit/377cff09446d21f16b0021be1a12373a401b73ea))
* **messages:**
  *  detail in VGL text ([d59daa82](https://github.com/jaayesta/queclink-parser/commit/d59daa82fbc40ca9ac89e6c7d813ba2d5350da48))
  *  correction in VGL text ([d462d72b](https://github.com/jaayesta/queclink-parser/commit/d462d72be4287c84409c0814dbeb10ebe1d31fed))
  *  new ACKs & DOG messages ([31ca8ff1](https://github.com/jaayesta/queclink-parser/commit/31ca8ff1afce267f8c6b7f482d03b12866281d7f))
* **DOG:**  better messages ([a264c439](https://github.com/jaayesta/queclink-parser/commit/a264c4394412b2970a9a6bb21950d43a439a2836))

##### Other Changes

* **examples:**
  *  examples for this dev ([38d586ac](https://github.com/jaayesta/queclink-parser/commit/38d586ac11eac439c3c70d15a8d6aa0f264151db))
  *  examples for this dev ([d2ac1248](https://github.com/jaayesta/queclink-parser/commit/d2ac1248ef96112cc0f4bec15fb581b3a4628c6d))
  *  examples for this dev ([befa2630](https://github.com/jaayesta/queclink-parser/commit/befa26302f18fd21983a7328a76af88cfa8818ab))

#### 1.5.5 (2023-10-13)

#### 1.5.4 (2023-10-13)

#### 1.5.3 (2023-10-13)

#### 1.5.2 (2023-10-13)

#### 1.5.1 (2023-10-13)

##### New Features

* **ack:**  datetime added to ack data ([6b66e8e9](https://github.com/jaayesta/queclink-parser/commit/6b66e8e93977c06469f0132125d23e91c88e9dfd))

##### Bug Fixes

* **lint:**  se corrigen test y console.log ([724fc6ee](https://github.com/jaayesta/queclink-parser/commit/724fc6eeeab90dee82b1a99687a57476ba3af58a))

### 1.5.0 (2023-03-08)

##### Bug Fixes

* **ACK:**  command field added to ACK generic commands ([bd5f8701](https://github.com/jaayesta/queclink-parser/commit/bd5f870172e86f654f74ecfabfe8de7b85139a88))

#### 1.4.3 (2023-03-04)

##### New Features

* **overSpeed:**  overspeedtype added to over speed alarm ([fc3554d4](https://github.com/jaayesta/queclink-parser/commit/fc3554d4b48b7da43b62931272fa048b68d1f736))

#### 1.4.2 (2023-01-16)

##### Bug Fixes

* **messages:**  fixes empty messages in events not supported directly. Adds raw message as message ([fa8eaf92](https://github.com/jaayesta/queclink-parser/commit/fa8eaf92b66623ea6ff53d6febc52e570d16b487))

#### 1.4.1 (2022-02-28)

##### New Features

* **gv500map:**  suport for gv500Map added ([6155dcbb](https://github.com/jaayesta/queclink-parser/commit/6155dcbb2a4feb8383e357beeca06c7d4feed4eb))

### 1.4.0 (2022-02-02)

##### New Features

* **gv55w:**  support for gv55w added ([6e6cde95](https://github.com/jaayesta/queclink-parser/commit/6e6cde95be791134f993059883db1184a52bac9a))

#### 1.3.21 (2021-11-03)

##### Bug Fixes

* **buff:**  buff pattern fixed ([882ebc02](https://github.com/jaayesta/queclink-parser/commit/882ebc02c1a7a483937086cc8f0415cd3a346121))

#### 1.3.20 (2021-09-23)

##### Bug Fixes

* **parse:**  add end character to all patterns ([44cf0796](https://github.com/jaayesta/queclink-parser/commit/44cf0796f07c5006f12e709a70e02e39b4188c6c))

#### 1.3.19 (2021-08-05)

##### Bug Fixes

* **gv600w:**  fix parse gv600w GTDAT short format ([bd995505](https://github.com/jaayesta/queclink-parser/commit/bd99550501610c5b9c8843b268e415a3fcb26247))

#### 1.3.18 (2021-06-22)

##### New Features

* **devices:**  support for GV600 series added ([4dc0c779](https://github.com/jaayesta/queclink-parser/commit/4dc0c779e2245c7a8802f4e24f222863268e27b9))

#### 1.3.17 (2021-04-23)

#### 1.3.16 (2020-10-28)

#### 1.3.15 (2020-08-13)

#### 1.3.14 (2020-07-30)

#### 1.3.13 (2020-07-20)

#### 1.3.12 (2020-07-13)

#### 1.3.11 (2020-02-28)

#### 1.3.10 (2020-02-24)

#### 1.3.9 (2020-01-31)

#### 1.3.8 (2020-01-15)

#### 1.3.7 (2020-01-10)

#### 1.3.6 (2020-01-09)

#### 1.3.5 (2020-01-09)

#### 1.3.4 (2019-10-16)

#### 1.3.3 (2019-06-05)

#### 1.3.2 (2019-06-05)

#### 1.3.1 (2019-04-23)

### 1.3.0 (2019-04-23)

### 1.2.0 (2019-03-07)

#### 1.1.4 (2019-01-22)

##### Bug Fixes

* **reportType:**  Report Type parser fixed for GTERI commands. ([2576ec71](https://github.com/jaayesta/queclink-parser/commit/2576ec716feb8b5b198ce8d3d577fdcc42e29183))
* **GV300W:**  GTERI report parser for GV300W with AC100 devices fixed ([fe1d02b0](https://github.com/jaayesta/queclink-parser/commit/fe1d02b085067e52fbeb05b0d2870edb2fe82d56))

#### 1.1.3 (2019-01-16)

#### 1.1.2 (2019-01-16)

#### 1.1.1 (2018-10-10)

##### Bug Fixes

* **gmt100:**  Correct GIS port alarms for gmt100. ([374af391](https://github.com/jaayesta/queclink-parser/commit/374af39106c29d9b4d4e7041cf7dd04b955d3c3c))

### 1.1.0 (2018-10-10)

##### New Features

* **GMT100:**  support for NMD alarms added to GMT100 devices. ([d025e5e3](https://github.com/jaayesta/queclink-parser/commit/d025e5e3e2919997b38dac997959605e5ba87d19))

#### 1.0.10 (2018-07-24)

#### 1.0.9 (2018-07-24)

#### 1.0.8 (2018-06-27)

#### 1.0.7 (2018-06-11)

#### 1.0.6 (2018-06-01)

#### 1.0.5 (2018-03-27)

#### 1.0.4 (2018-02-01)

#### 1.0.3 (2018-01-30)

#### 1.0.2 (2018-01-18)

#### 1.0.1 (2017-12-31)

##### Chores

* **package:**  update mocha to v4.1.0 ([44212cae](https://github.com/jaayesta/queclink-parser/commit/44212cae52ffd11458fb566771f19a5644a06d1b))

##### Bug Fixes

* **parser:**  fix parser GTINF with invalid data ([517daf67](https://github.com/jaayesta/queclink-parser/commit/517daf674d7be7a31a38d1a167b57acfa2aea55b))

## 1.0.0 (2017-12-28)

##### Chores

* **package:**  update dependencies ([b785d952](https://github.com/jaayesta/queclink-parser/commit/b785d95241ce4603d5a0dcf45081726142dd5510))

##### New Features

* **package:**
  *  update min node version to v8 ([d3ab7fc9](https://github.com/jaayesta/queclink-parser/commit/d3ab7fc931edb45032462a1c1e253db4f3a85388))
  *  remove lodash and moment ([b4c2a655](https://github.com/jaayesta/queclink-parser/commit/b4c2a65528ad0f5a3602f09326fc1b5e5b939264))

##### Code Style Changes

* **js:**  migrate to standardjs ([27c9edcb](https://github.com/jaayesta/queclink-parser/commit/27c9edcb8f4a486925e82aa409e98f2c78aae6a3))

#### 0.3.34 (2017-8-23)

#### 0.3.33 (2017-6-30)

#### 0.3.32 (2017-5-5)

#### 0.3.31 (2017-5-5)

#### 0.3.30 (2017-4-13)

#### 0.3.29 (2017-3-17)

#### 0.3.29 (2017-3-17)

#### 0.3.28 (2017-3-2)

#### 0.3.27 (2017-2-23)

#### 0.3.26 (2017-2-22)

#### 0.3.25 (2017-2-18)

#### 0.3.24 (2017-2-17)

#### 0.3.23 (2017-2-17)

#### 0.3.22 (2017-2-17)

#### 0.3.21 (2017-2-17)

##### Chores

* **package:** Upgrade eslint to v3.15.0 ([a03250e6](https://github.com/jaayesta/queclink-parser/commit/a03250e60da179bb7a081327934841b132fc5d93))
* **nvm:** Update to node v7 ([7c333936](https://github.com/jaayesta/queclink-parser/commit/7c333936e8afc76e0815991cde72b043249aea34))

##### Bug Fixes

* **parser:** Se agrego validacion del dato parsedData[24]. Fix #9 ([9404427a](https://github.com/jaayesta/queclink-parser/commit/9404427a2caadec022253bb9378c3f70424f6bc9))

#### 0.3.20 (2017-2-2)

#### 0.3.19 (2017-1-30)

#### 0.3.19 (2017-1-30)

#### 0.3.18 (2017-1-26)

#### 0.3.17 (2017-1-25)

#### 0.3.16 (2017-1-25)

#### 0.3.15 (2017-1-14)

##### Chores

* **travis:**
  * Add cache yarn ([fc970039](https://github.com/jaayesta/queclink-parser/commit/fc9700396c40c2f5269b0d03bf56fc3a85339dd9))
  * Update node versions ([2a8027f1](https://github.com/jaayesta/queclink-parser/commit/2a8027f1e19037366f77fda260905c0ad5cd6d22))
* **package:**
  * Upgrade min node version to v6 ([365a40ff](https://github.com/jaayesta/queclink-parser/commit/365a40ff82467c42f9e8a5a31621dc29cb2f5233))
  * Update dependencies ([398ec2b8](https://github.com/jaayesta/queclink-parser/commit/398ec2b849b9174b63469ae9fc84a5e52c6aa620))

#### 0.3.14 (2017-1-13)

#### 0.3.13 (2016-12-7)

##### Chores

* **package:** Update dependencies ([e80c849e](https://github.com/jaayesta/queclink-parser/commit/e80c849ee245a1f3e7e6b7b65a110376bd974f3e))

##### Bug Fixes

* **parser:** Return UNKNOWN if GV200 strange data ([57a401fb](https://github.com/jaayesta/queclink-parser/commit/57a401fbe4c6146df8e875f5860797cac277468a))

#### 0.3.12 (2016-11-29)

#### 0.3.11 (2016-11-25)

#### 0.3.10 (2016-11-18)

#### 0.3.9 (2016-11-18)

#### 0.3.8 (2016-11-11)

#### 0.3.7 (2016-11-3)

#### 0.3.6 (2016-11-3)

#### 0.3.5 (2016-11-3)

#### 0.3.4 (2016-11-2)

#### 0.3.3 (2016-11-2)

#### 0.3.2 (2016-11-2)

#### 0.3.1 (2016-11-2)

### 0.3.0 (2016-11-2)

##### Chores

* **package:**
  * Update yarn ([0dc6ea87](https://github.com/jaayesta/queclink-parser/commit/0dc6ea8701d2e2e289535de8a2f72cb226d80dbe))
  * Update eslint ([0ab45caa](https://github.com/jaayesta/queclink-parser/commit/0ab45caac1a5ac6155807dc448a4dcb2d8679bd7))
* **test:** Add alarm tests ([f0357dd0](https://github.com/jaayesta/queclink-parser/commit/f0357dd0d332edaa95a387f68308412ea45c993f))

##### New Features

* **messages:**
  * Add message to alarm ([38a19655](https://github.com/jaayesta/queclink-parser/commit/38a19655bde2bd0fd6769e7ad80095f208596fe7))
  * Add new spanish messages ([33103a42](https://github.com/jaayesta/queclink-parser/commit/33103a4261f2a6110840d7caa5602669a6391643))

##### Bug Fixes

* **parser:** Fix parse alarms ([2de4dc46](https://github.com/jaayesta/queclink-parser/commit/2de4dc4625a9a916a815c41edc4ef2413aa58589))

#### 0.2.24 (2016-10-28)

#### 0.2.23 (2016-10-28)

#### 0.2.22 (2016-10-28)

#### 0.2.21 (2016-10-28)

#### 0.2.20 (2016-10-24)

##### Bug Fixes

* **parser:** Fix parse coordinates ([28c94cae](https://github.com/jaayesta/queclink-parser/commit/28c94cae4f773c50464da012763ee417950aff88))

#### 0.2.19 (2016-10-24)

##### Bug Fixes

* **parser:** Fix parse coordinates ([7601677c](https://github.com/jaayesta/queclink-parser/commit/7601677c4050ebb4bc9cf8709bae7530f5a8f18a))

#### 0.2.18 (2016-10-24)

##### Bug Fixes

* **parser:** Fix parse coordinates ([0e493ed6](https://github.com/jaayesta/queclink-parser/commit/0e493ed601d88e352093abf2f01acc04a1328c5b))

#### 0.2.17 (2016-10-24)

##### Chores

* **package:** Update moment ([081568e5](https://github.com/jaayesta/queclink-parser/commit/081568e51610ad16f4fe57cd06eb7f2ad4f8f63f))

##### Bug Fixes

* **parser:** Acept duration and toggle in parseCommand. Fix serial and counter in parse ack ([205257ee](https://github.com/jaayesta/queclink-parser/commit/205257ee55948b8e47d0092fcf614b0cbbcd7eea))

#### 0.2.16 (2016-10-24)

#### 0.2.15 (2016-10-24)

##### Bug Fixes

* **test:** Fix input status test ([1e37125b](https://github.com/jaayesta/queclink-parser/commit/1e37125b04a40603050cdfa15bbc118f88a660e1))

#### 0.2.14 (2016-10-20)

#### 0.2.13 (2016-10-20)

#### 0.2.12 (2016-10-19)

#### 0.2.11 (2016-10-18)

##### Chores

* **package:**
  * Update yarn.lock ([6d1c2bfa](https://github.com/jaayesta/queclink-parser/commit/6d1c2bfadca2b1db3cbbb4b0898f729d3394fb3c))
  * Update eslint ([49d7af96](https://github.com/jaayesta/queclink-parser/commit/49d7af967cc9d396fd06ef9027f9ae732d6f7008))
  * Add contributors ([e5257002](https://github.com/jaayesta/queclink-parser/commit/e525700282cfb3f21b4d6e3c8aabd79a46cb694a))
  * Update dependencies ([ee6ae837](https://github.com/jaayesta/queclink-parser/commit/ee6ae837a9ac0ab02c5f7784bd9c48af95211fa3))
  * Update dependencies ([776e2e70](https://github.com/jaayesta/queclink-parser/commit/776e2e70ae69b30e37e4d187b1ff20c5470c05c7))
  * Add support to yarnpkg ([1ccafcb9](https://github.com/jaayesta/queclink-parser/commit/1ccafcb95cceda79a806b0c51b3854be24787081))
  * update mocha to version 3.1.2 ([5ac65abc](https://github.com/jaayesta/queclink-parser/commit/5ac65abc83e9838b8cee901a3561a5448fe15a61))
  * update mocha to version 3.1.1 ([6f6cb6db](https://github.com/jaayesta/queclink-parser/commit/6f6cb6db85ac6c3bff6901985e38b876bf9607e4))
  * update lodash to version 4.16.4 ([6cebd98a](https://github.com/jaayesta/queclink-parser/commit/6cebd98a3e88c2a6a6382250c17dace699f85feb))
  * update eslint to version 3.7.1 ([5c7f034f](https://github.com/jaayesta/queclink-parser/commit/5c7f034ffc124785f844ae17bbaecbf9b0757f65))
  * update lodash to version 4.16.3 ([2aec0db5](https://github.com/jaayesta/queclink-parser/commit/2aec0db5e64888cfbc0b62c85d336787b3d3dfd9))
  * update eslint to version 3.7.0 ([13880b14](https://github.com/jaayesta/queclink-parser/commit/13880b14830c69f69e4104ee4824e1cff0768878))

##### New Features

* **parser:** Add manufacturer to data ([3f49062c](https://github.com/jaayesta/queclink-parser/commit/3f49062cb83375390a4cd71fe53a1cceae293a9a))

#### 0.2.10 (2016-10-13)

#### 0.2.9 (2016-10-13)

##### Chores

* **messages:** Add "en" and "es" messages ([95b8c869](https://github.com/jaayesta/queclink-parser/commit/95b8c86977154aedb667c2213c3737bcc80c3bb9))

##### New Features

* **parser:** Add message to ack commands ([23d87951](https://github.com/jaayesta/queclink-parser/commit/23d87951f8f64ec2fa7796bbb69d4ae1c9786b7d))

#### 0.2.8 (2016-9-12)

#### 0.2.7 (2016-9-12)

##### Bug Fixes

* **parse:** Only parse if queclink valid data. ([c3cc7915](https://github.com/jaayesta/queclink-parser/commit/c3cc7915faf1d468dc44b7e1f9217c3099dd4055))

#### 0.2.6 (2016-9-5)

#### 0.2.5 (2016-8-31)

#### 0.2.4 (2016-8-31)

#### 0.2.3 (2016-8-30)

##### Bug Fixes

* **parser:** Fix getimei and add tests ([e05e1f23](https://github.com/jaayesta/queclink-parser/commit/e05e1f237fc78158661b9cd702ab59fbd5ac1489))

#### 0.2.2 (2016-8-30)

#### 0.2.1 (2016-8-25)

### 0.2.0 (2016-8-23)

#### 0.1.3 (2016-8-11)

#### 0.1.2 (2016-8-11)

##### Chores

* **src:** Only import extend module from lodash ([90108cb3](https://github.com/jaayesta/queclink-parser/commit/90108cb3f42576f7378b8e52766697398d344e4b))
* **test:** Add tests ([7737d74f](https://github.com/jaayesta/queclink-parser/commit/7737d74f3cafb57eaa490d58c5e28911364497ac))
* **package:** Update dependencies and add devDependencies for tests ([f12f1449](https://github.com/jaayesta/queclink-parser/commit/f12f1449447bdd46acd81e7eb2b66d1f46247071))

##### Bug Fixes

* **getAckCommand:** Fix get command ([b7878fa9](https://github.com/jaayesta/queclink-parser/commit/b7878fa9de0797bf6bda9440a1068d49f3341233))

#### 0.1.1 (2016-08-11)

* Added sos in status and mV to V in analog inputs in GV200 ([4bea809](https://github.com/jaayesta/queclink-parser/commit/4bea809))
* Fixed error in input status. ([ae876ce](https://github.com/jaayesta/queclink-parser/commit/ae876ce))
* Idling duration to int. ([99d08f5](https://github.com/jaayesta/queclink-parser/commit/99d08f5))
* Some data validation added and parse hex int lac, cell id and parse int mcc and mnc. ([f4d15b2](https://github.com/jaayesta/queclink-parser/commit/f4d15b2))
* Suport added for GPS Status alarms. ([d5c21b7](https://github.com/jaayesta/queclink-parser/commit/d5c21b7))
* Support added to a couple of alarms missed before. ([7d10c2a](https://github.com/jaayesta/queclink-parser/commit/7d10c2a))

### 0.1.0 (2016-08-10)

* Added support for new version devices GV200 and GV300 and deleted heartbeat unuseful data. ([58da8d2](https://github.com/jaayesta/queclink-parser/commit/58da8d2))
* Fixed parse Outputs commands. ([764b829](https://github.com/jaayesta/queclink-parser/commit/764b829))
* Remove data from readme. ([bd2c4dc](https://github.com/jaayesta/queclink-parser/commit/bd2c4dc))

#### 0.0.5 (2016-07-29)

* Added support to GV200. Fixed some errors in input/output status and altitude always float. ([ea1ba57](https://github.com/jaayesta/queclink-parser/commit/ea1ba57))

#### 0.0.4 (2016-07-28)

* Fixed error in some alarm. Deleted ERI message support. ([324cff7](https://github.com/jaayesta/queclink-parser/commit/324cff7))
* Fixed error with buffer data. ([8a136fe](https://github.com/jaayesta/queclink-parser/commit/8a136fe))
* Fixed some jamming report parser. ([58bafe3](https://github.com/jaayesta/queclink-parser/commit/58bafe3))
* No parseFloat to hourmeter. ([e86b6b7](https://github.com/jaayesta/queclink-parser/commit/e86b6b7))
* Some validations added and use info in readme. ([86afcf8](https://github.com/jaayesta/queclink-parser/commit/86afcf8))

#### 0.0.3 (2016-07-27)

* Add suport to buffer and add information to protocolversion in returned data. ([44f4cf6](https://github.com/jaayesta/queclink-parser/commit/44f4cf6))
* Fixed getAlarm ([3c18b5d](https://github.com/jaayesta/queclink-parser/commit/3c18b5d))
* Uncomment parse GMT100 in parse function and fix errors. ([c5fc4fc](https://github.com/jaayesta/queclink-parser/commit/c5fc4fc))

#### 0.0.2 (2016-07-27)

* Fix dependencies error. ([ae9cffe](https://github.com/jaayesta/queclink-parser/commit/ae9cffe))
* Fix errors and suport to GMT100 devices added. ([cd2a566](https://github.com/jaayesta/queclink-parser/commit/cd2a566))

#### 0.0.1 (2016-07-27)

* First commit. ([b000eb1](https://github.com/jaayesta/queclink-parser/commit/b000eb1))
