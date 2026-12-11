/******************************

脚本功能：贝乐虎
更新时间：2022-11-20
使用声明：此脚本仅供学习与交流，请勿转载与贩卖！⚠️⚠️⚠️

*******************************

[rewrite_local]

^https:\/\/aicblhapp\.ubestkid\.com\/course\/get[A-Za-z0-9_]+(?:\?[^#]*)?$ url script-response-body https://raw.githubusercontent.com/yejiuxing/QuantumultX/refs/heads/main/yczd/ubestkid.js


[mitm] 

hostname = aicblhapp.ubestkid.com

*******************************/

var _0x3d95=['replace','\x22unlockStatus\x22:1','\x22expiretime\x22:2099','\x22expireDate\x22:2099','\x22free\x22:1'];var _0x5cea=function(_0x3d9517,_0x5cea39){_0x3d9517=_0x3d9517-0x0;var _0x31d6f4=_0x3d95[_0x3d9517];return _0x31d6f4;};var body=$response['body'];body=body[_0x5cea('0x0')](/"free":0/g,_0x5cea('0x4'))[_0x5cea('0x0')](/"unlockStatus":0/g,_0x5cea('0x1'))['replace'](/"bought":0/g,'\x22bought\x22:1')['replace'](/"expiretime":\d+/g,_0x5cea('0x2'))['replace'](/"expireDate":\d+/g,_0x5cea('0x3'));$done({'body':body});
