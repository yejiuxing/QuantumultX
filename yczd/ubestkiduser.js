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

const _0x5788=['parse','expireDate','body','membershipResponse','forEach'];const _0x51bc=function(_0x578864,_0x51bc76){_0x578864=_0x578864-0x0;let _0x401300=_0x5788[_0x578864];return _0x401300;};let obj=JSON[_0x51bc('0x0')]($response[_0x51bc('0x2')]);if(Array['isArray'](obj['membershipResponse'])){obj['membershipResponse'][_0x51bc('0x4')](_0x548620=>{_0x548620['expireDate']=0x833;});}else if(obj[_0x51bc('0x3')]){obj['membershipResponse'][_0x51bc('0x1')]=0x833;}$done({'body':obj});
