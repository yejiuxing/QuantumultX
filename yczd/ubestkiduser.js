/******************************

脚本功能：贝乐虎
更新时间：2022-11-20
使用声明：此脚本仅供学习与交流，请勿转载与贩卖！⚠️⚠️⚠️

*******************************

[rewrite_local]

^https:\/\/uc\.ubestkid\.com\/web\/user\/getUserProfile(?:\?[^#]*)?$ url script-response-body https://raw.githubusercontent.com/yejiuxing/QuantumultX/refs/heads/main/yczd/ubestkiduser.js



[mitm] 

hostname = aicblhapp.ubestkid.com

*******************************/

var _0x1166=['\x22expireDate\x22:2099'];var _0x307f=function(_0x11668b,_0x307fee){_0x11668b=_0x11668b-0x0;var _0x316b70=_0x1166[_0x11668b];return _0x316b70;};var body=$response['body'];body=body['replace'](/"expireDate":\d+/g,_0x307f('0x0'));$done({'body':body});
