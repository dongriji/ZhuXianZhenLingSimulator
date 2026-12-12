//属性
var tiPoQiXue = 0;//体魄气血
var xiuZhenZhenQi = 0;//修真真气
var yuBaoGongJi = 0;//御宝攻击
var qiXue = 0;//气血
var zhenQi = 0;//真气
var yuanLi = 0;//元力
var gongJi = 0;//攻击
var fangYu = 0;//防御
var puGongMingZhong = 0;//普攻命中
var puGongDuoShan = 0;//普攻躲闪
var zhiMingShangHai = 0.00;//暴击伤害
var baoJiLv = 0.00;//暴击率
var jiNengMingZhong = 0.00;//技能命中
var jiNengDuoShan = 0.00;//技能躲闪
var jianMianZhiMingLv = 0.00;//被致命一击的概率减少
var jianMianZhiMingShangHai = 0.00;//减免暴击伤害
var yuXian = 0.00;//御仙
var yuMo = 0.00;//御魔
var yuFo = 0.00;//御佛
var xuanYun = 0;//眩晕抗性
var meiHuo = 0;//魅惑抗性
var xuRuo = 0;//虚弱抗性
var hunShui = 0;//昏睡抗性
var dingShen = 0;//定身抗性
var jianMianShangHai = 0.00;//减免伤害
var wuShiJianMian = 0.00;//无视减免
var keXian = 0.00;//克仙
var keMo = 0.00;//克魔
var keFo = 0.00;//克佛
var keRen = 0.00;//对人族伤害增加百分比
var keShen = 0.00;//对神裔伤害增加百分比
var keTian = 0.00;//对天脉伤害增加百分比
var keCang = 0.00;//对苍祇伤害增加百分比
var keGuai = 0.00;//对怪物伤害增加百分比
var yaoLing = 0;//曜灵
var cuiLing = 0;//淬灵
var fuJiaPuGongShangHai = 0;//附加普攻伤害
var jianMianPuGongShangHai = 0;//减免普攻伤害
var xiuWeiZengJia = 0;//修为增加
var duLingZengJia = 0;//渡灵属性增加百分比

var compare = [];//比较用的数组
var allUser = [];//当前使用的所有阵灵
var fbNameList = ['天琊', '噬魂', '伤心花', '玄火鉴', '斩龙剑','墨雪','阴阳镜','斩相思', '嗜血珠', '摄魂', '九龙神火罩','七星剑','轩辕剑', '乾坤青光戒',
	'如意乾坤袋', '五龙轮', '蟠龙幡', '八卦石', '神木骰', '山河扇', '玉净瓶'];//所有法宝名称列表

//初始化
$(function () {
	$('#zhenFaDengJi').val('2');
	$("#jiHuoVal , #xiaoHaoVal").niceScroll({
		touchbehavior: false,
		cursoropacitymax: 1.6,
		cursorwidth: 5,
		horizrailenabled: false,
		cursorborderradius: 5,
		autohidemode: false
	});
	//setInterval('ldd.favicon()', 300);
	window.onkeydown = function (e) {
		if (e.which) {
			if (e.which == 116) {
				if (confirm('确定刷新页面吗？刷新后页面数据将被清除！')) {
					location.reload();
				} else {
					return false;
				}
			}
		} else if (event.keyCode) {
			if (event.keyCode == 116) {
				if (confirm('确定刷新页面吗？刷新后页面数据将被清除！')) {
					location.reload();
				} else {
					return false;
				}
			}
		}
	};

	var xiuzhenSlide = new Hk({
		oScroll: $('#xiuzhenslider')[0],
		oSpan: $('#xiuzhenslider').children('span')[0],
		min: 1,
		max: 70,
		initVal: 1,
		iSWidth: 500,
		callback: function (val) {
			$('#xiuZhenDengJiInput').val(val);
		}
	});
	var jinjieSlide = new Hk({
		oScroll: $('#jinjieslider')[0],
		oSpan: $('#jinjieslider').children('span')[0],
		min: 0,
		max: 12,
		initVal: 0,
		iSWidth: 200,
		callback: function (val) {
			$('#useJinJieDengJi').val(val);
		}
	});
	var julingSlide = new Hk({
		oScroll: $('#julingslider')[0],
		oSpan: $('#julingslider').children('span')[0],
		min: -1,
		max: 12,
		initVal: -1,
		iSWidth: 200,
		callback: function (val) {
			$('#useJuLingDengJi').val(val);
		}
	});
	
	$('#xiuZhenDengJiInput').change(function () {
		if ($(this).val() != null && $(this).val() > 0) {
			var val = $(this).val();
			if ($(this).val() > 70) {
				val = 70;
			}
			xiuzhenSlide.slider(val);
		}
	});
	$('#useJinJieDengJi').change(function () {
		jinjieSlide.slider($(this).val());
	});
	$('#useJuLingDengJi').change(function () {
		julingSlide.slider($(this).val());
	});
});

//添加阵灵卡槽Div
function addCardDiv(obj, top, left) {
	var parent = $('<div class="personageCard" onclick="selectZhenLing(this,1)" onmousemove="mouseoverQueryCard(this)" onmouseout="mouseoutQueryCard(this)"></div>');
	parent.css({'top': top + 'px', 'left': (parseInt(left) - 10) + 'px'});
	obj.append(parent);
	var child = $('');
	parent.append(child);
	parent = $('<div class="magicWeaponCard" onclick="selectZhenLing(this,2)" onmousemove="mouseoverQueryCard(this)" onmouseout="mouseoutQueryCard(this)"></div>');
	parent.css({'top': (parseInt(top) + 120) + 'px', 'left': (parseInt(left) + 101) + 'px'});
	obj.append(parent);
	child = $('');
	parent.append(child);
}

//选择事件
function selectZhenFa() {
	var num = $('#zhenFaDengJi option:selected').val();
	var now = $('#hideValue').attr('zhenFaDengJi');
	var obj = $('#zhenCard')
		, zhenFaName = $('#zhenFaDengJi option:selected').text();
	if (num == now) {
		return;
	} else {
		var flag = false;
		if (allUser && allUser.length > 0) {
			if (confirm('确定更改阵灵等级？')) {
				flag = true;
				allUser = [];
				$('#allVal').empty();
				$('#jiHuoVal').empty();
				$('#xiaoHaoVal').empty();
			}
		} else {
			flag = true;
		}
		if (flag) {
			$('#hideValue').attr('zhenFaDengJi', num);
			$('#zhenFaName').html(zhenFaName);
			$('#zhenFaNameNow').html(zhenFaName);
			obj.empty();
			addCardDom(num, obj);
		}
	}
}

function addCardDom(num) {
	var obj = $('#zhenCard');

	function strChange(num, str) {
		$('#upZhenFaNum').html(num);
		$('#zhenFaNameNext').html(str);
	}

	switch (parseInt(num)) {
		case 2:
			strChange(2640, '三才天地阵')
			document.getElementById("zhenCard").style.background = "url(image/2.jpg)no-repeat";
			addCardDiv(obj, 105, 112);
			addCardDiv(obj, 255, 312);
			addCss();
			break;
		case 3:
			strChange(5920, '四门斗底阵');
			document.getElementById("zhenCard").style.background = "url(image/3.jpg)no-repeat";
			addCardDiv(obj, 34, 318);
			addCardDiv(obj, 178, 77);
			addCardDiv(obj, 332, 250);
			addCss();
			break;
		case 4:
			strChange(18760, '五虎群羊阵');
			document.getElementById("zhenCard").style.background = "url(image/4.jpg)no-repeat";
			addCardDiv(obj, 30, 192);
			addCardDiv(obj, 207, 66);
			addCardDiv(obj, 207, 343);
			addCardDiv(obj, 385, 193);
			addCss();
			break;
		case 5:
			strChange(64280, '六宇连方阵');
			document.getElementById("zhenCard").style.background = "url(image/5.jpg)no-repeat";
			addCardDiv(obj, 35, 204);
			addCardDiv(obj, 123, 48);
			addCardDiv(obj, 113, 348);
			addCardDiv(obj, 300, 109);
			addCardDiv(obj, 290, 298);
			addCss();
			break;
		case 6:
			strChange(232840, '七星北斗阵');
			document.getElementById("zhenCard").style.background = "url(image/6.jpg)no-repeat";
			addCardDiv(obj, 25, 202);
			addCardDiv(obj, 105, 42);
			addCardDiv(obj, 100, 360);
			addCardDiv(obj, 295, 45);
			addCardDiv(obj, 295, 364);
			addCardDiv(obj, 360, 211);
			addCss();
			break;
		case 7:
			strChange(698520, '八门金锁阵');
			document.getElementById("zhenCard").style.background = "url(image/7.jpg)no-repeat";
			addCardDiv(obj, 0, 207);
			addCardDiv(obj, 116, 74);
			addCardDiv(obj, 116, 340);
			addCardDiv(obj, 195, 206);
			addCardDiv(obj, 310, 29);
			addCardDiv(obj, 300, 372);
			addCardDiv(obj, 388, 206);
			addCss();
			break;
		case 8:
			strChange('---', '-----');
			document.getElementById("zhenCard").style.background = "url(image/8.jpg)no-repeat";
			addCardDiv(obj, 0, 9);
			addCardDiv(obj, 0, 375);
			addCardDiv(obj, 90, 138);
			addCardDiv(obj, 95, 269);
			addCardDiv(obj, 290, 112);
			addCardDiv(obj, 295, 244);
			addCardDiv(obj, 405, 6);
			addCardDiv(obj, 405, 375);
			addCss();
			break;
	}
}

function clearCurrentUser() {
	if (confirm('确定清空当前阵灵？')) {
		allUser = [];
		$('#allVal').empty();
		$('#jiHuoVal').empty();
		$('#xiaoHaoVal').empty();
		$('#zhenCard').empty();
		var num = $('#zhenFaDengJi option:selected').val();
		addCardDom(num);
	}
}

//添加样式
function addCss() {
	$('.personageCard,.magicWeaponCard').off('mouseover').on('mouseover', function () {
		$(this).addClass('mouseoverCss');
		$(this).siblings().removeClass('mouseoverCss');
	}).off('mouseout').on('mouseout', function () {
		$(this).removeClass('mouseoverCss');
	}).off('click').on('click', function () {
		$(this).addClass('mouseclickCss');
		$(this).siblings().removeClass('mouseclickCss');
	});
}

/**
 * 选择阵灵
 * @param type 1:角色  2：法宝
 */
function selectZhenLing(obj, type) {
	$('#hideValue').attr('type', type);
	$('.cardChoice').show();
	$('#xiangxi').empty();
	var name = $(obj).attr('userName');
	var userType = $(obj).attr('userType');
	var thisJinJieDengJi = $(obj).attr('jinJieDengJi');
	var thisJuLingDengJi = $(obj).attr('juLingDengJi');
	if (!ldd.isNull(thisJinJieDengJi)) {
		$('#useJinJieDengJi').val(thisJinJieDengJi);
	}
	if (!ldd.isNull(thisJuLingDengJi)) {
		$('#useJuLingDengJi').val(thisJuLingDengJi);
	}
	if (!ldd.isNull(type) && type == 1) {
		$('#jdButton').addClass('zhenling-1-2-2');
		$('#jdButton').siblings().removeClass('zhenling-1-2-2');
		$('#hideValue').attr({'clickType': '0'});
		if (!ldd.isNull(userType)) {
			if (userType == '绝顶') {
				loadAllCardDiv('绝顶');
			} else if (userType == '超凡') {
				loadAllCardDiv('超凡');
			} else if (userType == '上品') {
				loadAllCardDiv('上品');
			} else if (userType == '中品') {
				loadAllCardDiv('中品');
			}
			if (!ldd.isNull(name)) {
				$('#hideValue').attr({'clickType': '1', 'userName': name});
				$('div[name="' + name + '"]').addClass('zhenling-1-3-1-t');
				$('div[name="' + name + '"]').siblings().removeClass('zhenling-1-3-1-t');
				loadThisInfo('div[name="' + name + '"]', 1);
			}
		} else {
			loadAllCardDiv('绝顶');
		}
	} else {
		$('#fbButton').addClass('zhenling-1-2-2');
		$('#fbButton').siblings().removeClass('zhenling-1-2-2');
		loadAllCardDiv('法宝');
		$('#hideValue').attr({'clickType': '0'});
		if (!ldd.isNull(name)) {
			$('#hideValue').attr({'clickType': '1', 'userName': name});
			$('div[name="' + name + '"]').addClass('zhenling-1-3-1-t');
			$('div[name="' + name + '"]').siblings().removeClass('zhenling-1-3-1-t');
			loadThisInfo('div[name="' + name + '"]', 1);
		}
	}
}

//计算属性值
function countAll() {
	var cardArray = $('.personageCard,.magicWeaponCard');
	var jiHuoString = '', xiaoHaoString = '';
	$('#allVal').empty();
	$('#jiHuoVal').empty();
	$('#xiaoHaoVal').empty();
	if (cardArray.length > 0 && allUser.length > 0) {
		tiPoQiXue = 0;//体魄气血
		xiuZhenZhenQi = 0;//修真真气
		yuBaoGongJi = 0;//御宝攻击
		qiXue = 0;//气血
		zhenQi = 0;//真气
		yuanLi = 0;//元力
		gongJi = 0;//攻击
		fangYu = 0;//防御
		puGongMingZhong = 0;//普攻命中
		puGongDuoShan = 0;//普攻躲闪
		zhiMingShangHai = 0.00;//暴击伤害
		baoJiLv = 0.00;//暴击率
		jiNengMingZhong = 0.00;//技能命中
		jiNengDuoShan = 0.00;//技能躲闪
		jianMianZhiMingLv = 0.00;//被致命一击的概率减少
		jianMianZhiMingShangHai = 0.00;//减免暴击伤害
		yuXian = 0.00;//御仙
		yuMo = 0.00;//御魔
		yuFo = 0.00;//御佛
		xuanYun = 0;//眩晕抗性
		meiHuo = 0;//魅惑抗性
		xuRuo = 0;//虚弱抗性
		hunShui = 0;//昏睡抗性
		dingShen = 0;//定身抗性
		jianMianShangHai = 0.00;//减免伤害
		wuShiJianMian = 0.00;//无视减免
		keXian = 0.00;//克仙
		keMo = 0.00;//克魔
		keFo = 0.00;//克佛
		keRen = 0.00;//对人族伤害增加百分比
		keShen = 0.00;//对神裔伤害增加百分比
		keTian = 0.00;//对天脉伤害增加百分比
		keCang = 0.00;//对苍祇伤害增加百分比
		keGuai = 0.00;//对怪物伤害增加百分比
		yaoLing = 0;//曜灵
		cuiLing = 0;//淬灵
		fuJiaPuGongShangHai = 0;//附加普攻伤害
		jianMianPuGongShangHai = 0;//减免普攻伤害
		xiuWeiZengJia = 0;//修为增加
		duLingZengJia = 0;//渡灵属性增加百分比
		for (var i = 0; i < cardArray.length; i++) {
			if (JSON.stringify(allUser).indexOf($(cardArray[i]).attr('userName')) > -1) {
				if ($(cardArray[i]).attr('userType') == '法宝' && $(cardArray[i]).attr('xiuZhenDengJi') < 61) {
					tiPoQiXue = parseFloat($(cardArray[i]).attr('tiPo')) / 3 * parseInt($(cardArray[i]).attr('xiuZhenDengJi'));
					xiuZhenZhenQi = parseFloat(parseFloat($(cardArray[i]).attr('xiuZhen')) / 1.7138 * parseInt($(cardArray[i]).attr('xiuZhenDengJi')));
					yuBaoGongJi = parseFloat($(cardArray[i]).attr('yuBao')) / 30 * parseInt($(cardArray[i]).attr('xiuZhenDengJi'));
				} else if ($(cardArray[i]).attr('userType') == '法宝'){
					tiPoQiXue = parseFloat($(cardArray[i]).attr('tiPo')) / 2.9333 * parseInt($(cardArray[i]).attr('xiuZhenDengJi'));
					xiuZhenZhenQi = parseFloat(parseFloat($(cardArray[i]).attr('xiuZhen')) / 1.6759 * parseInt($(cardArray[i]).attr('xiuZhenDengJi')));
					yuBaoGongJi = parseFloat($(cardArray[i]).attr('yuBao')) / 29.5161 * parseInt($(cardArray[i]).attr('xiuZhenDengJi'));
				} else if ($(cardArray[i]).attr('xiuZhenDengJi') < 61){
					tiPoQiXue = parseFloat($(cardArray[i]).attr('tiPo')) / 1.2 * parseInt($(cardArray[i]).attr('xiuZhenDengJi'));
					xiuZhenZhenQi = parseFloat(parseFloat($(cardArray[i]).attr('xiuZhen')) / 1.2 * parseInt($(cardArray[i]).attr('xiuZhenDengJi')));
					yuBaoGongJi = parseFloat($(cardArray[i]).attr('yuBao')) / 12 * parseInt($(cardArray[i]).attr('xiuZhenDengJi'));
				} else {
					tiPoQiXue = parseFloat($(cardArray[i]).attr('tiPo')) / 1.17308 * parseInt($(cardArray[i]).attr('xiuZhenDengJi'));
					xiuZhenZhenQi = parseFloat(parseFloat($(cardArray[i]).attr('xiuZhen')) / 1.17308 * parseInt($(cardArray[i]).attr('xiuZhenDengJi')));
					yuBaoGongJi = parseFloat($(cardArray[i]).attr('yuBao')) / 11.7308 * parseInt($(cardArray[i]).attr('xiuZhenDengJi'));
				}
				addAllVal('气血', tiPoQiXue);
				addAllVal('真气', xiuZhenZhenQi);
				addAllVal('攻击', yuBaoGongJi);
				var oneVal = parseFloat($(cardArray[i]).attr('oneVal'));
				var twoVal = parseFloat($(cardArray[i]).attr('twoVal'));
				var fourVal = parseFloat($(cardArray[i]).attr('fourVal'));
				var sixVal = parseFloat($(cardArray[i]).attr('sixVal'));
				var nineVal = parseFloat($(cardArray[i]).attr('nineVal'));
				var twelveVal = parseFloat($(cardArray[i]).attr('twelveVal'));
				if (parseInt($(cardArray[i]).attr('jinJieDengJi')) > 11) {
				    if (parseInt($(cardArray[i]).attr('juLingDengJi')) < 1) {
					
		    	    }
				    else if ($(cardArray[i]).attr('userType') == '法宝' && parseInt($(cardArray[i]).attr('juLingDengJi')) < 2) {
			    		oneVal = oneVal * 1.05;
				    	twoVal = twoVal * 1.05;
				    	fourVal = fourVal * 1.05;
				    	sixVal = sixVal * 1.05;
				    	nineVal = nineVal * 1.05;
				    	twelveVal = twelveVal * 1.05;
				    }
					else if (parseInt($(cardArray[i]).attr('juLingDengJi')) < 2) {
			    		oneVal = oneVal * 1.02;
				    	twoVal = twoVal * 1.02;
				    	fourVal = fourVal * 1.02;
				    	sixVal = sixVal * 1.02;
				    	nineVal = nineVal * 1.02;
				    	twelveVal = twelveVal * 1.02;
				    }
			    	else if ($(cardArray[i]).attr('userType') == '法宝' && parseInt($(cardArray[i]).attr('juLingDengJi')) < 6) {
			     		oneVal = oneVal * 1.20;
				    	twoVal = twoVal * 1.20;
				    	fourVal = fourVal * 1.20;
				    	sixVal = sixVal * 1.20;
				    	nineVal = nineVal * 1.20;
				    	twelveVal = twelveVal * 1.20;
		    	    }
					else if (parseInt($(cardArray[i]).attr('juLingDengJi')) < 6) {
			     		oneVal = oneVal * 1.07;
				    	twoVal = twoVal * 1.07;
				    	fourVal = fourVal * 1.07;
				    	sixVal = sixVal * 1.07;
				    	nineVal = nineVal * 1.07;
				    	twelveVal = twelveVal * 1.07;
		    	    }
				    else if ($(cardArray[i]).attr('userType') == '法宝' && parseInt($(cardArray[i]).attr('juLingDengJi')) < 9) {
				    	oneVal = oneVal * 1.48;
				    	twoVal = twoVal * 1.48;
				    	fourVal = fourVal * 1.48;
				    	sixVal = sixVal * 1.48;
				    	nineVal = nineVal * 1.48;
				    	twelveVal = twelveVal * 1.48;
		    	    }
					else if (parseInt($(cardArray[i]).attr('juLingDengJi')) < 9) {
				    	oneVal = oneVal * 1.16;
				    	twoVal = twoVal * 1.16;
				    	fourVal = fourVal * 1.16;
				    	sixVal = sixVal * 1.16;
				    	nineVal = nineVal * 1.16;
				    	twelveVal = twelveVal * 1.16;
		    	    }
				    else if ($(cardArray[i]).attr('userType') == '法宝' && parseInt($(cardArray[i]).attr('juLingDengJi')) >= 9) {
				    	oneVal = oneVal * 2.00;
				    	twoVal = twoVal * 2.00;
				    	fourVal = fourVal * 2.00;
				    	sixVal = sixVal * 2.00;
				    	nineVal = nineVal * 2.00;
				    	twelveVal = twelveVal * 2.00;
		    	    }
					else if (parseInt($(cardArray[i]).attr('juLingDengJi')) >= 9) {
				    	oneVal = oneVal * 1.30;
				    	twoVal = twoVal * 1.30;
				    	fourVal = fourVal * 1.30;
				    	sixVal = sixVal * 1.30;
				    	nineVal = nineVal * 1.30;
				    	twelveVal = twelveVal * 1.30;
		    	    }
				}
				if (parseInt($(cardArray[i]).attr('jinJieDengJi')) > 11) {
				    if (parseInt($(cardArray[i]).attr('juLingDengJi')) > 3) {
				    	addAllVal($(cardArray[i]).attr('jfour'), $(cardArray[i]).attr('jfourVal'));
				    }				
				    if (parseInt($(cardArray[i]).attr('juLingDengJi')) > 11) {
				    	addAllVal($(cardArray[i]).attr('jtwelve'), $(cardArray[i]).attr('jtwelveVal'));
				    }
				}
				if (parseInt($(cardArray[i]).attr('jinJieDengJi')) > 0) {
				    addAllVal($(cardArray[i]).attr('one'), oneVal);
			    }
			    if (parseInt($(cardArray[i]).attr('jinJieDengJi')) > 1) {
			    	addAllVal($(cardArray[i]).attr('two'), twoVal);
			    }
			    if (parseInt($(cardArray[i]).attr('jinJieDengJi')) > 3) {
			    	addAllVal($(cardArray[i]).attr('four'), fourVal);
			    }
			    if (parseInt($(cardArray[i]).attr('jinJieDengJi')) > 5) {
				   	addAllVal($(cardArray[i]).attr('six'), sixVal);
			    }
			    if (parseInt($(cardArray[i]).attr('jinJieDengJi')) > 8) {
				    addAllVal($(cardArray[i]).attr('nine'), nineVal);
				}
			    if (parseInt($(cardArray[i]).attr('jinJieDengJi')) > 11) {
			    	addAllVal($(cardArray[i]).attr('twelve'), twelveVal);
			    }
				
				yaoLing += parseInt($(cardArray[i]).attr('yaoLing') == 0 ? '0' : parseInt($(cardArray[i]).attr('yaoLing'))
				* (parseInt($(cardArray[i]).attr('jinJieDengJi')) + 1));
				if (parseInt($(cardArray[i]).attr('xiuZhenDengJi')) == 1) {
					cuiLing += parseInt($(cardArray[i]).attr('juLingDengJi')) * (parseInt($(cardArray[i]).attr('juLingDengJi'))+1) * parseInt($(cardArray[i]).attr('cuiLing')) * 62.5;
				}else if (parseInt($(cardArray[i]).attr('xiuZhenDengJi')) <61){
					cuiLing += (parseInt($(cardArray[i]).attr('xiuZhenDengJi')) * 2 * parseInt($(cardArray[i]).attr('cuiLing'))	- 2 * parseInt($(cardArray[i]).attr('cuiLing'))) * (parseInt($(cardArray[i]).attr('xiuZhenDengJi')) - 1) / 2 + parseInt($(cardArray[i]).attr('juLingDengJi')) * (parseInt($(cardArray[i]).attr('juLingDengJi'))+1) * parseInt($(cardArray[i]).attr('cuiLing')) * 62.5;
				}else if (parseInt($(cardArray[i]).attr('xiuZhenDengJi')) >60){
					cuiLing += ((parseInt($(cardArray[i]).attr('xiuZhenDengJi')) * 2 * parseInt($(cardArray[i]).attr('cuiLing'))	- 2 * parseInt($(cardArray[i]).attr('cuiLing'))) * (parseInt($(cardArray[i]).attr('xiuZhenDengJi')) - 1) / 2)+((parseInt($(cardArray[i]).attr('xiuZhenDengJi')) - 60) * 7616 * parseInt($(cardArray[i]).attr('cuiLing'))/80) + (parseInt($(cardArray[i]).attr('cuiLing')) * 64 * (parseInt($(cardArray[i]).attr('xiuZhenDengJi')) - 61)*(parseInt($(cardArray[i]).attr('xiuZhenDengJi')) - 60)/80) + parseInt($(cardArray[i]).attr('juLingDengJi')) * (parseInt($(cardArray[i]).attr('juLingDengJi'))+1) * parseInt($(cardArray[i]).attr('cuiLing')) * 62.5;
				}
				var cuiLingSingle ="";
				if (parseInt($(cardArray[i]).attr('xiuZhenDengJi')) == 1) {
					cuiLingSingle = parseInt(0);
				}else if (parseInt($(cardArray[i]).attr('xiuZhenDengJi')) <61){
					cuiLingSingle = (parseInt($(cardArray[i]).attr('xiuZhenDengJi')) * 2 * parseInt($(cardArray[i]).attr('cuiLing'))	- 2 * parseInt($(cardArray[i]).attr('cuiLing'))) * (parseInt($(cardArray[i]).attr('xiuZhenDengJi')) - 1) / 2;
				}else if (parseInt($(cardArray[i]).attr('xiuZhenDengJi')) >60){
					cuiLingSingle = ((parseInt($(cardArray[i]).attr('xiuZhenDengJi')) * 2 * parseInt($(cardArray[i]).attr('cuiLing'))	- 2 * parseInt($(cardArray[i]).attr('cuiLing'))) * (parseInt($(cardArray[i]).attr('xiuZhenDengJi')) - 1) / 2)+((parseInt($(cardArray[i]).attr('xiuZhenDengJi')) - 60) * 7616 * parseInt($(cardArray[i]).attr('cuiLing'))/80) + (parseInt($(cardArray[i]).attr('cuiLing')) * 64 * (parseInt($(cardArray[i]).attr('xiuZhenDengJi')) - 61)*(parseInt($(cardArray[i]).attr('xiuZhenDengJi')) - 60)/80);
				}
				if (parseInt($(cardArray[i]).attr('juLingDengJi')) > 0 ) {
					cuiLingSingle += parseInt($(cardArray[i]).attr('juLingDengJi')) * (parseInt($(cardArray[i]).attr('juLingDengJi'))+1) * parseInt($(cardArray[i]).attr('cuiLing')) * 62.5;
				}
				var tempCuiLingString = "";
				if (parseInt($(cardArray[i]).attr('xiuZhenDengJi')) > 1 || parseInt($(cardArray[i]).attr('juLingDengJi')) > 0) {
					tempCuiLingString = '&nbsp;&nbsp;沧浪冰珠： + '	+ cuiLingSingle + '<br/>' + '<br/>';
				}
				xiaoHaoString += $(cardArray[i]).attr('userName') + '： + '
					+ (parseInt($(cardArray[i]).attr('jinJieDengJi')) + 1)
					+ '张<br/>' + ($(cardArray[i]).attr('yaoLing') == 0 ? '&nbsp;&nbsp;无法曜灵' : '&nbsp;&nbsp;宝奁玉尘：+ ' + parseInt($(cardArray[i]).attr('yaoLing'))
					* (parseInt($(cardArray[i]).attr('jinJieDengJi')) + 1)) + '<br/>'
					+ tempCuiLingString;
			}
			//查看激活属性
			var flag = false;
			if (i == cardArray.length - 1) {
				for (var k = 0; k < cardArray.length; k++) {
					if (JSON.stringify(allUser).indexOf($(cardArray[k]).attr('userName')) > -1) {
						for (var x = 0; x < combinations.length; x++) {
							if (combinations[x].name == $(cardArray[k]).attr('userName')) {
								if (combinations[x].tiaoJian.indexOf("、") > -1){
								    var tiaoJian = combinations[x].tiaoJian.split('、');
								    if (tiaoJian.length > 0) {
								    	for (var j = 0; j < tiaoJian.length; j++) {
								    		if (JSON.stringify(allUser).indexOf(tiaoJian[j]) > -1) {
									    		flag = true;
									    	} else {
									    		flag = false;
										    	break;
										    }
									    }
									    if (flag) {
									    	jiHuoString += combinations[x].combinationName + '<br/>';
								    		jiHuoString += '达成条件：' + combinations[x].tiaoJian + '同时上阵<br/>';
								    		jiHuoString += '激活属性：' + returnString(combinations[x].activateProperty, combinations[x].activatePropertyVal) + '<br/>';
											if (typeof(combinations[x].activateHighProperty) !="undefined" && parseInt($(cardArray[k]).attr('juLingDengJi')) > 0){
												jiHuoString += '激活高级属性：' + returnString(combinations[x].activateHighProperty, combinations[x].activateHighPropertyVal) + '</span><br/><br/>';
											}else {
												jiHuoString += '<br/>';
											}
									    	$('#jiHuoVal').append(jiHuoString);
									    	addAllVal(combinations[x].activateProperty, combinations[x].activatePropertyVal);
											if (parseInt($(cardArray[k]).attr('juLingDengJi')) > 0) {
											addAllVal(combinations[x].activateHighProperty, combinations[x].activateHighPropertyVal);
											}
									    	jiHuoString = '';
									    }
								    }	flag = false;
								}else if (combinations[x].tiaoJian.indexOf("被") > -1){
									var tiaoJian = combinations[x].tiaoJian.split('被');
								    if (tiaoJian.length > 0) {
								    	for (var j = 0; j < tiaoJian.length; j++) {
								    		if (JSON.stringify(allUser).indexOf(tiaoJian[j]) > -1) {
									    		flag = true;
									    	} else {
									    		flag = false;
										    	break;
										    }
									    }
									    if (flag && document.getElementById("jiHuoVal").innerHTML.indexOf(combinations[x].combinationName) == -1 && parseInt($(cardArray[k]).attr('juLingDengJi')) > 0) {
									    	jiHuoString += combinations[x].combinationName + '<br/>';
								    		jiHuoString += '达成条件：' + combinations[x].tiaoJian + '装备<br/>';
								    		jiHuoString += '激活属性：' + returnString(combinations[x].activateProperty, combinations[x].activatePropertyVal) + '<br/><br/>';
									    	$('#jiHuoVal').append(jiHuoString);
									    	addAllVal(combinations[x].activateProperty, combinations[x].activatePropertyVal);
									    	jiHuoString = '';
									    }
								    }	flag = false;
								}
							}
						}
					}
				}
			}
		}

		$('#allVal').empty().append(allPropertyString());
		$('#xiaoHaoVal').append(xiaoHaoString);
		if (yaoLing != 0 || cuiLing != 0) {
			$('#xiaoHaoVal').append('统计：<br/>' + (yaoLing == 0 ? '' : '&nbsp;&nbsp;宝奁玉尘：+ ' + yaoLing + '<br/>')
				+ (cuiLing == 0 ? '' : '&nbsp;&nbsp;沧浪冰珠： + ' + cuiLing));
		}
	}
}

function allPropertyString() {
	var string = '';
	string += (qiXue != 0) ? '气血&nbsp;+' + parseInt(qiXue) + '<br/>' : '';
	string += (zhenQi != 0) ? '真气&nbsp;+' + parseInt(zhenQi) + '<br/>' : '';
	string += (gongJi != 0) ? '攻击&nbsp;+' + parseInt(gongJi) + '<br/>' : '';
	string += (fangYu != 0) ? '防御&nbsp;+' + fangYu.toFixed(0) + '<br/>' : '';
	string += (puGongMingZhong != 0) ? '命中&nbsp;+' + puGongMingZhong.toFixed(0) + '<br/>' : '';
	string += (puGongDuoShan != 0) ? '躲闪&nbsp;+' + puGongDuoShan.toFixed(0) + '<br/>' : '';
	string += (baoJiLv != 0) ? '暴击率&nbsp;+' + baoJiLv.toFixed(2) + '%<br/>' : '';
	string += (zhiMingShangHai != 0) ? '暴击伤害&nbsp;+' + zhiMingShangHai.toFixed(2) + '%<br/>' : '';
	string += (xuanYun != 0) ? '眩晕抗性&nbsp;+' + xuanYun.toFixed(0) + '<br/>' : '';
	string += (xuRuo != 0) ? '虚弱抗性&nbsp;+' + xuRuo.toFixed(0) + '<br/>' : '';
	string += (dingShen != 0) ? '定身抗性&nbsp;+' + dingShen.toFixed(0) + '<br/>' : '';
	string += (meiHuo != 0) ? '魅惑抗性&nbsp;+' + meiHuo.toFixed(0) + '<br/>' : '';
	string += (hunShui != 0) ? '昏睡抗性&nbsp;+' + hunShui.toFixed(0) + '<br/>' : '';
	string += (fuJiaPuGongShangHai != 0) ? '附加伤害&nbsp;+' + fuJiaPuGongShangHai.toFixed(0) + '<br/>' : '';
	string += (jianMianPuGongShangHai != 0) ? '减免伤害&nbsp;+' + jianMianPuGongShangHai.toFixed(0) + '<br/>' : '';
	string += (jianMianZhiMingLv != 0) ? '被致命一击的概率减少&nbsp;' + jianMianZhiMingLv.toFixed(2) + '%<br/>' : '';
	string += (jianMianZhiMingShangHai != 0) ? '受到致命一击伤害减少&nbsp;' + jianMianZhiMingShangHai.toFixed(2) + '%<br/>' : '';
	string += (jiNengDuoShan != 0) ? '增加技能躲闪&nbsp;' + jiNengDuoShan.toFixed(2) + '<br/>' : '';
	string += (jiNengMingZhong != 0) ? '增加技能命中&nbsp;' + jiNengMingZhong.toFixed(2) + '<br/>' : '';
	string += (jianMianShangHai != 0) ? '减免伤害&nbsp;+' + jianMianShangHai.toFixed(2) + '%<br/>' : '';
	string += (yuXian != 0) ? '御仙&nbsp;+' + yuXian.toFixed(2) + '%<br/>' : '';
	string += (yuMo != 0) ? '御魔&nbsp;+' + yuMo.toFixed(2) + '%<br/>' : '';
	string += (yuFo != 0) ? '御佛&nbsp;+' + yuFo.toFixed(2) + '%<br/>' : '';
	string += (wuShiJianMian != 0) ? '无视人物伤害减免百分比&nbsp;+' + wuShiJianMian.toFixed(2) + '%<br/>' : '';
	string += (keXian != 0) ? '对仙阵营伤害增加百分比&nbsp;+' + keXian.toFixed(2) + '%<br/>' : '';
	string += (keMo != 0) ? '对魔阵营伤害增加百分比&nbsp;+' + keMo.toFixed(2) + '%<br/>' : '';
	string += (keFo != 0) ? '对佛阵营伤害增加百分比&nbsp;+' + keFo.toFixed(2) + '%<br/>' : '';
	string += (keRen != 0) ? '对人族伤害增加百分比&nbsp;+' + keRen.toFixed(2) + '%<br/>' : '';
	string += (keShen != 0) ? '对神裔伤害增加百分比&nbsp;+' + keShen.toFixed(2) + '%<br/>' : '';
	string += (keTian != 0) ? '对天脉伤害增加百分比&nbsp;+' + keTian.toFixed(2) + '%<br/>' : '';
	string += (keCang != 0) ? '对苍祇伤害增加百分比&nbsp;+' + keCang.toFixed(2) + '%<br/>' : '';
	string += (keGuai != 0) ? '对怪物伤害增加百分比&nbsp;+' + keGuai.toFixed(2) + '%<br/>' : '';
	string += (xiuWeiZengJia != 0) ? '获得修为&nbsp;+' + xiuWeiZengJia.toFixed(2) + '%<br/>' : '';
	string += (yuanLi != 0) ? '元力&nbsp;+' + parseInt(yuanLi) + '<br/>' : '';
	return string;
}

function addAllVal(str, val) {
	if (!ldd.isNull(str)) {
		if (str == '气血') {
			qiXue += parseFloat(val);
		}
		if (str == '真气') {
			zhenQi += parseFloat(val);
		}
		if (str == '攻击') {
			gongJi += parseFloat(val);
		}
		if (str == '防御') {
			fangYu += parseFloat(val);
		}
		if (str == '命中') {
			puGongMingZhong += parseFloat(val);
		}
		if (str == '躲闪') {
			puGongDuoShan += parseFloat(val);
		}
		if (str == '暴击率') {
			baoJiLv += parseFloat(val);
		}
		if (str == '暴击伤害') {
			zhiMingShangHai += parseFloat(val);
		}
		if (str == '眩晕抗性') {
			xuanYun += parseFloat(val);
		}
		if (str == '虚弱抗性') {
			xuRuo += parseFloat(val);
		}
		if (str == '定身抗性') {
			dingShen += parseFloat(val);
		}
		if (str == '魅惑抗性') {
			meiHuo += parseFloat(val);
		}
		if (str == '昏睡抗性') {
			hunShui += parseFloat(val);
		}
		if (str == '附加伤害') {
			fuJiaPuGongShangHai += parseFloat(val);
		}
		if (str == '减免普攻伤害') {
			jianMianPuGongShangHai += parseFloat(val);
		}
		if (str == '被致命一击的概率减少') {
			jianMianZhiMingLv += parseFloat(val);
		}
		if (str == '受到致命一击伤害减少') {
			jianMianZhiMingShangHai += parseFloat(val);
		}
		if (str == '增加技能躲闪') {
			jiNengDuoShan += parseFloat(val);
		}
		if (str == '增加技能命中') {
			jiNengMingZhong += parseFloat(val);
		}
		if (str == '减免伤害') {
			jianMianShangHai += parseFloat(val);
		}
		if (str == '御仙') {
			yuXian += parseFloat(val);
		}
		if (str == '御魔') {
			yuMo += parseFloat(val);
		}
		if (str == '御佛') {
			yuFo += parseFloat(val);
		}
		if (str == '无视人物伤害减免百分比') {
			wuShiJianMian += parseFloat(val);
		}
		if (str == '对仙阵营伤害增加百分比') {
			keXian += parseFloat(val);
		}
		if (str == '对魔阵营伤害增加百分比') {
			keMo += parseFloat(val);
		}
		if (str == '对佛阵营伤害增加百分比') {
			keFo += parseFloat(val);
		}
		if (str == '对人族伤害增加百分比') {
			keRen += parseFloat(val);
		}
		if (str == '对神裔伤害增加百分比') {
			keShen += parseFloat(val);
		}
		if (str == '对天脉伤害增加百分比') {
			keTian += parseFloat(val);
		}
		if (str == '对苍祇伤害增加百分比') {
			keCang += parseFloat(val);
		}
		if (str == '对怪物伤害增加百分比') {
			keGuai += parseFloat(val);
		}
		if (str == '获得修为') {
			xiuWeiZengJia += parseFloat(val);
		}
		if (str == '元力') {
			yuanLi += parseFloat(val);
		}
		if (str == '渡灵属性增加百分比') {
			duLingZengJia += parseFloat(val);
		}
	}
}

/**阵灵*/

//切换
function changePin(obj, flag) {
	if ($('#hideValue').attr('type') != null && $('#hideValue').attr('type') == '1' && flag == 5) {//角色卡槽
		alert('您选的是角色卡槽，请选择角色牌！');
		return;
	}
	if ($('#hideValue').attr('type') != null && $('#hideValue').attr('type') == '2' && flag != 5) {//法宝卡槽
		alert('您选的是法宝卡槽，请选择法宝牌！');
		return;
	}
	$(obj).addClass('zhenling-1-2-2');
	$(obj).siblings().removeClass('zhenling-1-2-2');
	if (flag == 1) {
		loadAllCardDiv('绝顶');
	} else if (flag == 2) {
		loadAllCardDiv('超凡');
	} else if (flag == 3) {
		loadAllCardDiv('上品');
	} else if (flag == 4) {
		loadAllCardDiv('中品');
	} else if (flag == 5) {
		loadAllCardDiv('法宝');
	}
}
//加载阵灵
function loadAllCardDiv(flag) {
	if (!ldd.isNull(flag)) {
		var obj = $('#loadZhenLing'), data = [], cls = '';
		obj.empty();
		if (flag == '绝顶') {
			data = jueDingZhenLing;
			cls = 'zhenling-1-3-1';
		} else if (flag == '超凡') {
			data = chaoFanZhenLing;
			cls = 'zhenling-1-3-1 zhenling-1-3-2';
		} else if (flag == '上品') {
			data = shangPinZhenLing;
			cls = 'zhenling-1-3-1 zhenling-1-3-3';
		} else if (flag == '中品') {
			data = zhongPinZhenLing;
			cls = 'zhenling-1-3-1 zhenling-1-3-4';
		} else if (flag == '法宝') {
			data = faBaoZhenLing;
			cls = 'zhenling-1-3-1';
		}
		for (var i = 0; i < data.length; i++) {
			var child = $('<div style="width:181px;height:273px;padding-top:0px;margin:0px auto">' + '<img src="'+data[i].img+'" alt="'+data[i].name+'" width="181px" height="273px"/></div>');
			child.attr({
				'class': cls
				, 'type': flag
				, 'name': data[i].name
				, 'xiuZhenDengJi': data[i].xiuZhenDengJi
				, 'jinJieDengJi': data[i].jinJieDengJi
				, 'juLingDengJi': data[i].juLingDengJi
				, 'tiPo': data[i].tiPo
				, 'xiuZhen': data[i].xiuZhen
				, 'yuBao': data[i].yuBao
				, 'tiPoQiXue': data[i].tiPoQiXue
				, 'xiuZhenZhenQi': data[i].xiuZhenZhenQi
				, 'yuBaoGongJi': data[i].yuBaoGongJi
				, 'yaoLing': data[i].yaoLing
				, 'cuiLing': data[i].cuiLing
				, 'one': data[i].one
				, 'two': data[i].two
				, 'four': data[i].four
				, 'six': data[i].six
				, 'nine': data[i].nine
				, 'twelve': data[i].twelve
				, 'oneVal': data[i].oneVal
				, 'twoVal': data[i].twoVal
				, 'fourVal': data[i].fourVal
				, 'sixVal': data[i].sixVal
				, 'nineVal': data[i].nineVal
				, 'twelveVal': data[i].twelveVal
				, 'jone': data[i].jone
				, 'jtwo': data[i].jtwo
				, 'jfour': data[i].jfour
				, 'jsix': data[i].jsix
				, 'jnine': data[i].jnine
				, 'jtwelve': data[i].jtwelve
				, 'joneVal': data[i].joneVal
				, 'jtwoVal': data[i].jtwoVal
				, 'jfourVal': data[i].jfourVal
				, 'jsixVal': data[i].jsixVal
				, 'jnineVal': data[i].jnineVal
				, 'jtwelveVal': data[i].jtwelveVal
			});
			obj.append(child);
			if ('40' == data[i].cuiLing) {
				$(child).addClass('zhenling-1-3-2');
			} else if ('16' == data[i].cuiLing) {
				$(child).addClass('zhenling-1-3-3');
			} else if ('8' == data[i].cuiLing) {
				$(child).addClass('zhenling-1-3-4');
			}
		}
		;
		$('.zhenling-1-3-1').mouseover(function () {
			$(this).addClass('zhenling-1-3-1-h');
			$(this).siblings().removeClass('zhenling-1-3-1-h');
		}).mouseout(function () {
			$(this).removeClass('zhenling-1-3-1-h');
		}).click(function () {
			$(this).addClass('zhenling-1-3-1-t');
			$(this).siblings().removeClass('zhenling-1-3-1-t');
			loadThisInfo(this, 1);
		});
	}
}

//加载阵灵属性查看
function loadThisInfo(obj, flag) {
	var name, parentObj = [];
	if (flag == 1) {
		parentObj = $('#xiangxi');
		name = $(obj).attr('name');
	} else {
		parentObj = $('#offsetCard');
		name = $(obj).attr('userName');
	}
	parentObj.empty();
	var xiuZhenDengJi = $(obj).attr('xiuZhenDengJi');
	var jinJieDengJi = $(obj).attr('jinJieDengJi');
	var juLingDengJi = $(obj).attr('juLingDengJi');
	var tiPo = $(obj).attr('tiPo');
	var xiuZhen = $(obj).attr('xiuZhen');
	var yuBao = $(obj).attr('yuBao');
	var tiPoQiXue = 0;
	var xiuZhenZhenQi = 0;
	var yuBaoGongJi = 0;
	var maxLevelFlag = false, qiXueZengYi = 0, zhenQiZengYi = 0, gongJiZengYi = 0;
	if (parseInt(xiuZhenDengJi) == 70) {
		maxLevelFlag = true;
	}
	var fbFlag = $(obj).attr('userType') == '法宝' || $(obj).attr('type') == '法宝';
	qiXueZengYi = ldd.arithmetic.qiXueCount($(obj).attr('tiPo'), fbFlag, xiuZhenDengJi);
	zhenQiZengYi = ldd.arithmetic.zhenQiCount($(obj).attr('xiuZhen'), fbFlag, xiuZhenDengJi);
	gongJiZengYi = ldd.arithmetic.yuBaoCount($(obj).attr('yuBao'), fbFlag, xiuZhenDengJi);
	tiPoQiXue = parseInt(qiXueZengYi * parseInt(xiuZhenDengJi));
	xiuZhenZhenQi = parseInt(zhenQiZengYi * parseInt(xiuZhenDengJi));
	yuBaoGongJi = parseInt(gongJiZengYi * parseInt(xiuZhenDengJi));
	var yaoLing = $(obj).attr('yaoLing');
	var cuiLing = $(obj).attr('cuiLing');
	var one = $(obj).attr('one');
	var two = $(obj).attr('two');
	var four = $(obj).attr('four');
	var six = $(obj).attr('six');
	var nine = $(obj).attr('nine');
	var twelve = $(obj).attr('twelve');
	var oneVal = $(obj).attr('oneVal');
	var twoVal = $(obj).attr('twoVal');
	var fourVal = $(obj).attr('fourVal');
	var sixVal = $(obj).attr('sixVal');
	var nineVal = $(obj).attr('nineVal');
	var twelveVal = $(obj).attr('twelveVal');
	var jone = $(obj).attr('jone');
	var jtwo = $(obj).attr('jtwo');
	var jfour = $(obj).attr('jfour');
	var jsix = $(obj).attr('jsix');
	var jnine = $(obj).attr('jnine');
	var jtwelve = $(obj).attr('jtwelve');
	var joneVal = $(obj).attr('joneVal');
	var jtwoVal = $(obj).attr('jtwoVal');
	var jfourVal = $(obj).attr('jfourVal');
	var jsixVal = $(obj).attr('jsixVal');
	var jnineVal = $(obj).attr('jnineVal');
	var jtwelveVal = $(obj).attr('jtwelveVal');
	var info = '';
	if (parseInt(jinJieDengJi) < 12) {
		juLingDengJi = -1;
	}
	info += '<span class="span-1">' + name + '</span><br/><br/>修真等级：' + xiuZhenDengJi + '<br/>进阶等级：' + ((jinJieDengJi == 0) ? '未进阶' : jinJieDengJi) + '<br/>聚灵等级：' + ((juLingDengJi == -1 || typeof(juLingDengJi) == "undefined") ? '未聚灵' : juLingDengJi)+ '<br/>体魄：'
		+ tiPo + '------<span class="span-2">气血：' + tiPoQiXue + '</span>------' + (maxLevelFlag ? '最高值' : '增减:' + qiXueZengYi.toFixed(1))
		+ '<br/>修真：' + xiuZhen + '------<span class="span-2">真气：' + xiuZhenZhenQi + '</span>------' + (maxLevelFlag ? '最高值' : '增减:' + zhenQiZengYi.toFixed(1))
		+ '<br/>御宝：' + yuBao + '------<span class="span-2">攻击：' + yuBaoGongJi + '</span>------' + (maxLevelFlag ? '最高值' : '增减:' + gongJiZengYi.toFixed(1))
		+ '<br/>曜灵：' + ((yaoLing == 0) ? '无法曜灵' : yaoLing)
		+ '<br/>淬灵需要：' + (maxLevelFlag ? '已满级' : '<span class="span-4">' + (ldd.arithmetic.cuiLingCount(xiuZhenDengJi, cuiLing)))
		+ '</span><br/><br/>渡灵属性：<br/>';
	var span1 = 'span-2', span2 = 'span-2', span3 = 'span-2', span4 = 'span-2', span5 = 'span-2', span6 = 'span-2';
	if (parseInt(jinJieDengJi) > 11) {

	} else if (parseInt(jinJieDengJi) > 8) {
		span6 = 'span-3';
	} else if (parseInt(jinJieDengJi) > 5) {
		span5 = span6 = 'span-3';
	} else if (parseInt(jinJieDengJi) > 3) {
		span4 = span5 = span6 = 'span-3';
	} else if (parseInt(jinJieDengJi) > 1) {
		span3 = span4 = span5 = span6 = 'span-3';
	} else if (parseInt(jinJieDengJi) > 0) {
		span2 = span3 = span4 = span5 = span6 = 'span-3';
	} else {
		span1 = span2 = span3 = span4 = span5 = span6 = 'span-3';
	}
	info += '<span class="' + span1 + '">1阶增益：' + returnString(one, oneVal) + '</span><br/>';
	info += '<span class="' + span2 + '">2阶增益：' + returnString(two, twoVal) + '</span><br/>';
	info += '<span class="' + span3 + '">4阶增益：' + returnString(four, fourVal) + '</span><br/>';
	info += '<span class="' + span4 + '">6阶增益：' + returnString(six, sixVal) + '</span><br/>';
	info += '<span class="' + span5 + '">9阶增益：' + returnString(nine, nineVal) + '</span><br/>';
	info += '<span class="' + span6 + '">12阶增益：' + returnString(twelve, twelveVal) + '</span><br/><br/>';	
	if (typeof(juLingDengJi) != "undefined" && typeof(jone) != "undefined") {
		info += '</span>聚灵属性：<br/>';
	    if (parseInt(juLingDengJi) > 11) {

	    } else if (parseInt(juLingDengJi) > 8) {
	    	span6 = 'span-3';
	    } else if (parseInt(juLingDengJi) > 5) {
	    	span5 = span6 = 'span-3';
	    } else if (parseInt(juLingDengJi) > 3) {
	    	span4 = span5 = span6 = 'span-3';
    	} else if (parseInt(juLingDengJi) > 1) {
	    	span3 = span4 = span5 = span6 = 'span-3';
	    } else if (parseInt(juLingDengJi) > 0) {
	    	span2 = span3 = span4 = span5 = span6 = 'span-3';
	    } else {
	    	span1 = span2 = span3 = span4 = span5 = span6 = 'span-3';
	    }
	    info += '<span class="' + span1 + '">1阶增益：' + returnString(jone, joneVal) + '</span><br/>';
    	info += '<span class="' + span2 + '">2阶增益：' + returnString(jtwo, jtwoVal) + '</span><br/>';
    	info += '<span class="' + span3 + '">4阶增益：' + returnString(jfour, jfourVal) + '</span><br/>';
    	info += '<span class="' + span4 + '">6阶增益：' + returnString(jsix, jsixVal) + '</span><br/>';
	    info += '<span class="' + span5 + '">9阶增益：' + returnString(jnine, jnineVal) + '</span><br/>';
	    info += '<span class="' + span6 + '">12阶增益：' + returnString(jtwelve, jtwelveVal) + '</span><br/><br/>';
	}
	parentObj.append(info);
	var cardArray = $('.personageCard');
	var string = '';
	for (var i = 0; i < combinations.length; i++) {
		if (combinations[i].name == name) {
			string += combinations[i].combinationName + '<br/>';
			var jiHuoFlag = false;
			if (cardArray && cardArray.length > 1) {
				for (var g = 0; g < cardArray.length; g++) {
					var flag = false;
					if (g == cardArray.length - 1) {
						for (var k = 0; k < cardArray.length; k++) {
							if (allUser.indexOf($(cardArray[k]).attr('userName')) > -1) {
								for (var x = 0; x < combinations.length; x++) {
									if (combinations[x].name == $(cardArray[k]).attr('userName')) {
										if (combinations[x].tiaoJian.indexOf("、") > -1){
										    var tiaoJian = combinations[x].tiaoJian.split('、');
										    if (tiaoJian.length > 0) {
										    	for (var j = 0; j < tiaoJian.length; j++) {
										    		if (allUser.indexOf(tiaoJian[j]) > -1 && tiaoJian[0] == name) {
										    			flag = true;
										    		} else {
											    		flag = false;
											    		break;
											    	}
											    }
											    if (flag && combinations[i].combinationName == combinations[x].combinationName) {
											    	string += '达成条件：' + combinations[x].tiaoJian + '同时上阵<br/>';
											    	string += '<span class="span-2">激活属性：' + returnString(combinations[x].activateProperty, combinations[x].activatePropertyVal) + '</span><br/>';
													if (typeof(combinations[i].activateHighProperty) !="undefined"){
														string += '<span class="span-3">激活高级属性：' + returnString(combinations[i].activateHighProperty, combinations[i].activateHighPropertyVal) + '</span><br/><br/>';
													}else {
														string += '<br/>';
													}
											    	parentObj.append(string);
												    string = '';
												    jiHuoFlag = true;
											    }
										    }	flag = false;
										} else if (combinations[x].tiaoJian.indexOf("被") > -1){
											var tiaoJian = combinations[x].tiaoJian.split('被');
										    if (tiaoJian.length > 0) {
										    	for (var j = 0; j < tiaoJian.length; j++) {
										    		if (allUser.indexOf(tiaoJian[j]) > -1 && tiaoJian[0] == name) {
										    			flag = true;
										    		} else {
											    		flag = false;
											    		break;
											    	}
											    }
											    if (flag && combinations[i].combinationName == combinations[x].combinationName) {
											    	string += '达成条件：' + combinations[x].tiaoJian + '装备<br/>';
											    	string += '<span class="span-2">激活属性：' + returnString(combinations[x].activateProperty, combinations[x].activatePropertyVal) + '</span><br/><br/>';
											    	parentObj.append(string);
												    string = '';
												    jiHuoFlag = true;
											    }
										    }	flag = false;
										}
									}
								}
							}
						}
					}
				}
			}
			if (!jiHuoFlag && combinations[i].tiaoJian.indexOf("、") > -1) {
				string += '达成条件：' + combinations[i].tiaoJian + '同时上阵<br/>';
				string += '<span class="span-3">激活属性：' + returnString(combinations[i].activateProperty, combinations[i].activatePropertyVal) + '</span><br/>';
				if (typeof(combinations[i].activateHighProperty) !="undefined") {
				    string += '<span class="span-3">激活高级属性：' + returnString(combinations[i].activateHighProperty, combinations[i].activateHighPropertyVal) + '</span><br/><br/>';
				}else {
					string += '<br/>';
				}
				parentObj.append(string);
				string = '';
			}else if (!jiHuoFlag && combinations[i].tiaoJian.indexOf("被") > -1){
				string += '达成条件：' + combinations[i].tiaoJian + '装备<br/>';
				string += '<span class="span-3">激活属性：' + returnString(combinations[i].activateProperty, combinations[i].activatePropertyVal) + '</span><br/><br/>';
				parentObj.append(string);
				string = '';
			}
		}
	}
}

//
function returnString(str, val) {
	var returnString = '';
	if (!ldd.isNull(str)) {
		if (str == '气血') {
			returnString = '气血&nbsp;+' + val;
		}
		if (str == '真气') {
			returnString = '真气&nbsp;+' + val;
		}
		if (str == '元力') {
			returnString = '元力&nbsp;+' + val;
		}
		if (str == '攻击') {
			returnString = '攻击&nbsp;+' + val;
		}
		if (str == '防御') {
			returnString = '防御&nbsp;+' + val;
		}
		if (str == '命中') {
			returnString = '命中&nbsp;+' + val;
		}
		if (str == '躲闪') {
			returnString = '躲闪&nbsp;+' + val;
		}
		if (str == '暴击伤害') {
			returnString = '暴击伤害&nbsp;+' + val + '%';
		}
		if (str == '暴击率') {
			returnString = '暴击率&nbsp;+' + val + '%';
		}
		if (str == '增加技能命中') {
			returnString = '增加技能命中&nbsp;' + val;
		}
		if (str == '增加技能躲闪') {
			returnString = '增加技能躲闪&nbsp;' + val;
		}
		if (str == '被致命一击的概率减少') {
			returnString = '被致命一击的概率减少&nbsp;' + val + '%';
		}
		if (str == '受到致命一击伤害减少') {
			returnString = '受到致命一击伤害减少&nbsp;' + val + '%';
		}
		if (str == '眩晕抗性') {
			returnString = '眩晕抗性&nbsp;+' + val;
		}
		if (str == '魅惑抗性') {
			returnString = '魅惑抗性&nbsp;+' + val;
		}
		if (str == '虚弱抗性') {
			returnString = '虚弱抗性&nbsp;+' + val;
		}
		if (str == '昏睡抗性') {
			returnString = '昏睡抗性&nbsp;+' + val;
		}
		if (str == '定身抗性') {
			returnString = '定身抗性&nbsp;+' + val;
		}
		if (str == '减免伤害') {
			returnString = '减免伤害&nbsp;+' + val + '%';
		}
		if (str == '御仙') {
			returnString = '御仙&nbsp;+' + val + '%';
		}
		if (str == '御魔') {
			returnString = '御魔&nbsp;+' + val + '%';
		}
		if (str == '御佛') {
			returnString = '御佛&nbsp;+' + val + '%';
		}
		if (str == '无视人物伤害减免百分比') {
			returnString = '无视人物伤害减免百分比&nbsp;+' + val + '%';
		}
		if (str == '对仙阵营伤害增加百分比') {
			returnString = '对仙阵营伤害增加百分比&nbsp;+' + val + '%';
		}
		if (str == '对魔阵营伤害增加百分比') {
			returnString = '对魔阵营伤害增加百分比&nbsp;+' + val + '%';
		}
		if (str == '对佛阵营伤害增加百分比') {
			returnString = '对佛阵营伤害增加百分比&nbsp;+' + val + '%';
		}
		if (str == '对人族伤害增加百分比') {
			returnString = '对人族伤害增加百分比&nbsp;+' + val + '%';
		}
		if (str == '对神裔伤害增加百分比') {
			returnString = '对神裔伤害增加百分比&nbsp;+' + val + '%';
		}
		if (str == '对天脉伤害增加百分比') {
			returnString = '对天脉伤害增加百分比&nbsp;+' + val + '%';
		}
		if (str == '对苍祇伤害增加百分比') {
			returnString = '对苍祇伤害增加百分比&nbsp;+' + val + '%';
		}
		if (str == '对怪物伤害增加百分比') {
			returnString = '对怪物伤害增加百分比&nbsp;+' + val + '%';
		}
		if (str == '附加伤害') {
			returnString = '附加伤害&nbsp;+' + val;
		}
		if (str == '减免普攻伤害') {
			returnString = '减免伤害&nbsp;+' + val;
		}
		if (str == '获得修为') {
			returnString = '获得修为&nbsp;+' + val + '%';
		}
		if (str == '渡灵属性增加百分比') {
			returnString = '渡灵属性增加百分比&nbsp;+' + val + '%';
		}
	}
	return returnString;
}
//使用
function useIt() {
	var obj = $('.zhenling-1-3-1-t');
	if (obj.length == 0) {
		alert('请选择需要使用的阵灵！');
		return;
	}
	var clickType = $('#hideValue').attr('clickType');
	var userName = $('#hideValue').attr('userName');
	if (!ldd.isNull(clickType) && !ldd.isNull(userName) && clickType == '1') {
		if (allUser.length > 0) {
			for (var i = 0; i < allUser.length; i++) {
				if (userName == allUser[i].name) {
					allUser.splice(i, 1);
				}
			}
		}
	}
	var name = $(obj).attr('name');
	var flag = true;
	if ($(obj).attr('type') != '法宝') {
		if (allUser.length > 0) {
			for (var i = 0; i < allUser.length; i++) {
				if (allUser[i].name == name) {
					flag = false;
				}
			}
		}
	}
	if (!flag) {
		alert('该角色已在阵法上');
		return;
	}
	var userType = $(obj).attr('type');
	var xiuZhenDengJi = 1;
	if (ldd.isNull($('#xiuZhenDengJiInput').val()) || parseInt(($('#xiuZhenDengJiInput').val())) < 1) {
		xiuZhenDengJi = 1;
	} else if (parseInt(($('#xiuZhenDengJiInput').val())) > 70) {
		xiuZhenDengJi = 70;
	} else {
		xiuZhenDengJi = $('#xiuZhenDengJiInput').val();
	}
	var jinJieDengJi = $('#useJinJieDengJi option:selected').text();
	var juLingDengJi = $('#useJuLingDengJi option:selected').text();
	var userId = !ldd.isNull($('.mouseclickCss').attr('id')) ? parseInt($('.mouseclickCss').attr('id')) : ldd.setOnlyId();
	var user = {
		id: userId,
		name: name,
		xiuZhenDengJi: xiuZhenDengJi,
		jinJieDengJi: jinJieDengJi,
		juLingDengJi: juLingDengJi,
		tiPo: $(obj).attr('tiPo'),
		xiuZhen: $(obj).attr('xiuZhen'),
		yuBao: $(obj).attr('yuBao'),
		cuiLing: $(obj).attr('cuiLing'),
		type: $(obj).attr('type')
	};

	allUser.push(user);
	/*var tiPoQiXue = $(obj).attr('tiPoQiXue');
	 var xiuZhenZhenQi = $(obj).attr('xiuZhenZhenQi');
	 var yuBaoGongJi = $(obj).attr('yuBaoGongJi');*/
	var tiPo = $(obj).attr('tiPo');
	var xiuZhen = $(obj).attr('xiuZhen');
	var yuBao = $(obj).attr('yuBao');
	var yaoLing = $(obj).attr('yaoLing');
	var cuiLing = $(obj).attr('cuiLing');
	var one = $(obj).attr('one');
	var two = $(obj).attr('two');
	var four = $(obj).attr('four');
	var six = $(obj).attr('six');
	var nine = $(obj).attr('nine');
	var twelve = $(obj).attr('twelve');
	var jone = $(obj).attr('jone');
	var jtwo = $(obj).attr('jtwo');
	var jfour = $(obj).attr('jfour');
	var jsix = $(obj).attr('jsix');
	var jnine = $(obj).attr('jnine');
	var jtwelve = $(obj).attr('jtwelve');
	$('.mouseclickCss').empty();
	$('.mouseclickCss').attr({
		'id': userId,
		'one': one,
		'two': two,
		'four': four,
		'six': six,
		'nine': nine,
		'twelve': twelve,
		'jone': jone,
		'jtwo': jtwo,
		'jfour': jfour,
		'jsix': jsix,
		'jnine': jnine,
		'jtwelve': jtwelve,
		'tiPo': tiPo,
		'xiuZhen': xiuZhen,
		'yuBao': yuBao,
		'yaoLing': yaoLing,
		'cuiLing': cuiLing,
		'userName': name,
		'userType': userType,
		'xiuZhenDengJi': xiuZhenDengJi,
		'jinJieDengJi': jinJieDengJi,
		'juLingDengJi': juLingDengJi,
		'oneVal': $(obj).attr('oneVal'),
		'twoVal': $(obj).attr('twoVal'),
		'fourVal': $(obj).attr('fourVal'),
		'sixVal': $(obj).attr('sixVal'),
		'nineVal': $(obj).attr('nineVal'),
		'twelveVal': $(obj).attr('twelveVal'),
		'joneVal': $(obj).attr('joneVal'),
		'jtwoVal': $(obj).attr('jtwoVal'),
		'jfourVal': $(obj).attr('jfourVal'),
		'jsixVal': $(obj).attr('jsixVal'),
		'jnineVal': $(obj).attr('jnineVal'),
		'jtwelveVal': $(obj).attr('jtwelveVal')
	});
	var htmlStr = '';
	if ($(obj).attr('type') == '法宝') {
		$('.mouseclickCss').append('<div class=""><div class="clearCss"><img src="image/delete.png" class="cardDelete"/></div><br />' + displayName(name, true) + '</div>');
		htmlStr = '';
	} else {
		$('.mouseclickCss').append('<div class="cardName"><div class="clearCss"><img src="image/delete.png" class="cardDelete"/></div>' + displayName(name, true) + '</div>');
	}
	$('.mouseclickCss').append(htmlStr);
	$('.mouseclickCss input').click(function (e) {
		e.stopPropagation();
	});
	$('.mouseclickCss .cardUp,.mouseclickCss .cardDown').click(function (e) {
		var $input = $(this).siblings('input');
		var $val = $input.val();
		var $parent = $(this).parents('.personageCard').length > 0 ? $(this).parents('.personageCard') : $(this).parents('.magicWeaponCard');
		if ('cardUp' == $(this).attr('class')) {
			if ('xiuzhen' == $(this).attr('type')) {
				if ($val < 70) {
					//$input.val(parseInt($val) + 1);
					//$parent.attr('xiuzhendengji', parseInt($val) + 1);
					var user = {
						id: $parent.attr('id'),
						xiuZhenDengJi: parseInt($val) + 1
					};
					changeAllUser(user);
					countAll();
				}
			} else {
				if ($val < 12) {
					//$input.val(parseInt($val) + 1);
					//$parent.attr('jinjiedengji', parseInt($val) + 1);
					var user = {
						id: $parent.attr('id'),
						jinJieDengJi: parseInt($val) + 1
					};
					changeAllUser(user);
					countAll();
				}
			}
		} else {
			if ('xiuzhen' == $(this).attr('type')) {
				if ($val > 1) {
					//$input.val(parseInt($val) - 1);
					//$parent.attr('xiuzhendengji', parseInt($val) - 1);
					var user = {
						id: $parent.attr('id'),
						xiuZhenDengJi: parseInt($val) - 1
					};
					changeAllUser(user);
					countAll();
				}
			} else {
				if ($val > 0) {
					//$input.val(parseInt($val) - 1);
					//$parent.attr('jinjiedengji', parseInt($val) - 1);
					var user = {
						id: $parent.attr('id'),
						jinJieDengJi: parseInt($val) - 1
					};
					changeAllUser(user);
					countAll();
				}
			}
		}
		e.stopPropagation();
	});
	$('.clearCss').click(function (e) {
		var $parent = $(this).parent().parent();
		var name = $parent.attr('username');
		$parent.css('background-color', 'none').removeAttr('userName');
		if ($parent.attr('usertype') == '法宝') {
			$parent.html('');
		} else {
			$parent.html('');
		}
		if (allUser.length > 0) {
			for (var i = 0; i < allUser.length; i++) {
				if (name == allUser[i].name) {
					allUser.splice(i, 1);
				}
			}
		}
		countAll();
		$('#offsetCard').empty();
		$('#offsetCard').hide();
		e.stopPropagation();
	});
	$('.mouseclickCss').css('background-color', obj.css('background-color'));
	$('.mouseclickCss').removeClass('mouseclickCss');
	closeWindow();
	countAll();
}

function changeAllUser(user) {
	if (user && allUser && allUser.length > 0) {
		for (var i = 0; i < allUser.length; i++) {
			if (allUser[i].id == user.id) {
				$.extend(allUser[i], user);
			}
		}
		var cardArray = $('.personageCard,.magicWeaponCard');
		for (var i = 0; i < cardArray.length; i++) {
			if (user.id == $(cardArray[i]).attr('id')) {
				if (user.xiuZhenDengJi) {
					$(cardArray[i]).attr('xiuZhenDengJi', user.xiuZhenDengJi);
					$(cardArray[i]).find('input').eq('0').val(user.xiuZhenDengJi);
				} else {
					$(cardArray[i]).attr('jinJieDengJi', user.jinJieDengJi);
					$(cardArray[i]).find('input').eq('1').val(user.jinJieDengJi);
				}
			}
		}
	}
}

//卡片显示
function displayName(name, flag) {
	var nameString = '';
	if($('#hideValue').attr('type') == '2' && flag != 5){
		nameString = '<img src="image/'+name+'.png" width="23px" height="23px"/>';
	}
	else{
		nameString = '<img src="image/'+name+'.png" width="120px" height="181px"/>';
	}
	
	return nameString;
}

//关闭
function closeWindow() {
	$('.cardChoice').hide();
	$('.mouseclickCss').removeClass('mouseclickCss');
}

function mouseoverQueryCard(obj) {
	if (!ldd.isNull($(obj).attr('userName'))) {
		$('#offsetCard').css({'left': $(obj).offset().left + 130 + 'px'});
		loadThisInfo(obj, 2);
		$('#offsetCard').show();
	}
}

function mouseoutQueryCard(obj) {
	$('#offsetCard').empty().hide();
}

/**
 * 添加比较
 */
function addCompare() {
	if (allUser && allUser.length > 0) {
		var parent = $('<div class="zhenfa-compare-1"></div>'),
			child = $('<div class="zhenfa-compare-1-1"><div class="zhenfa-compare-1-1-1">比较</div><div class="zhenfa-compare-1-1-2"><img src="image/delete.png" class="compareDelete"></div></div>'),
			string = '';
		$('#compareDiv').append(parent);
		parent.append(child);
		$('.zhenfa-compare-1-1-2').click(function () {
			$(this).parent().parent().remove();
		});
		child = $('<div class="zhenfa-compare-1-2"></div>');
		parent.append(child);
		for (var i = 0; i < allUser.length; i++) {
			if (fbNameList.indexOf(allUser[i].name) == -1) {
				child.append('<div class="zhenfa-compare-1-2-1">' + allUser[i].name + '/' + allUser[i].xiuZhenDengJi + '/' + allUser[i].jinJieDengJi + '</div>');
			}
		}
		child = $('<div class="zhenfa-compare-1-3"></div>');
		parent.append(child);
		//string += (qiXue != 0) ? '气血&nbsp;+' + parseInt(qiXue) + '<br/>' : '';
		//string += (zhenQi != 0) ? '真气&nbsp;+' + parseInt(zhenQi) + '<br/>' : '';
		//string += (yuanLi != 0) ? '元力&nbsp;+' + parseInt(yuanLi) + '<br/>' : '';
		//string += (gongJi != 0) ? '攻击&nbsp;+' + parseInt(gongJi) + '<br/>' : '';
		//string += (fangYu != 0) ? '防御&nbsp;+' + fangYu + '<br/>' : '';
		//string += (puGongMingZhong != 0) ? '命中&nbsp;+' + puGongMingZhong + '<br/>' : '';
		//string += (puGongDuoShan != 0) ? '躲闪&nbsp;+' + puGongDuoShan + '<br/>' : '';
		//string += (baoJiLv != 0) ? '暴击率&nbsp;+' + baoJiLv.toFixed(2) + '%<br/>' : '';
		//string += (zhiMingShangHai != 0) ? '暴击伤害&nbsp;+' + zhiMingShangHai.toFixed(2) + '%<br/>' : '';
		//string += (jianMianZhiMingLv != 0) ? '被致命一击的概率减少&nbsp;' + jianMianZhiMingLv.toFixed(2) + '%<br/>' : '';
		//string += (jianMianZhiMingShangHai != 0) ? '受到致命一击伤害减少&nbsp;' + jianMianZhiMingShangHai.toFixed(2) + '%<br/>' : '';
		//string += (xuanYun != 0) ? '眩晕抗性&nbsp;+' + xuanYun + '<br/>' : '';
		//string += (xuRuo != 0) ? '虚弱抗性&nbsp;+' + xuRuo + '<br/>' : '';
		//string += (dingShen != 0) ? '定身抗性&nbsp;+' + dingShen + '<br/>' : '';
		//string += (meiHuo != 0) ? '魅惑抗性&nbsp;+' + meiHuo + '<br/>' : '';
		//string += (hunShui != 0) ? '昏睡抗性&nbsp;+' + hunShui + '<br/>' : '';
		//string += (jiNengDuoShan != 0) ? '增加技能躲闪&nbsp;' + jiNengDuoShan.toFixed(2) + '<br/>' : '';
		//string += (jiNengMingZhong != 0) ? '增加技能命中&nbsp;' + jiNengMingZhong.toFixed(2) + '<br/>' : '';
		//string += (yuXian != 0) ? '御仙&nbsp;+' + yuXian.toFixed(2) + '%<br/>' : '';
		//string += (yuMo != 0) ? '御魔&nbsp;+' + yuMo.toFixed(2) + '%<br/>' : '';
		//string += (yuFo != 0) ? '御佛&nbsp;+' + yuFo.toFixed(2) + '%<br/>' : '';
		//string += (jianMianShangHai != 0) ? '减免伤害&nbsp;+' + jianMianShangHai.toFixed(2) + '%<br/>' : '';
		//string += (wuShiJianMian != 0) ? '无视人物伤害减免百分比&nbsp;+' + wuShiJianMian.toFixed(2) + '%<br/>' : '';
		//string += (keXian != 0) ? '对仙阵营伤害增加百分比&nbsp;+' + keXian.toFixed(2) + '%<br/>' : '';
		//string += (keMo != 0) ? '对魔阵营伤害增加百分比&nbsp;+' + keMo.toFixed(2) + '%<br/>' : '';
		//string += (keFo != 0) ? '对佛阵营伤害增加百分比&nbsp;+' + keFo.toFixed(2) + '%<br/>' : '';
		//string += (keRen != 0) ? '对人族伤害增加百分比&nbsp;+' + keRen.toFixed(2) + '%<br/>' : '';
		//string += (keShen != 0) ? '对神裔伤害增加百分比&nbsp;+' + keShen.toFixed(2) + '%<br/>' : '';
		//string += (keTian != 0) ? '对天脉伤害增加百分比&nbsp;+' + keTian.toFixed(2) + '%<br/>' : '';
		//string += (keCang != 0) ? '对苍祇伤害增加百分比&nbsp;+' + keCang.toFixed(2) + '%<br/>' : '';
		//string += (keGuai != 0) ? '对怪物伤害增加百分比&nbsp;+' + keGuai.toFixed(2) + '%<br/>' : '';
		//string += (fuJiaPuGongShangHai != 0) ? '附加伤害&nbsp;+' + fuJiaPuGongShangHai + '<br/>' : '';
		//string += (jianMianPuGongShangHai != 0) ? '减免伤害&nbsp;+' + jianMianPuGongShangHai + '<br/>' : '';
		//string += (xiuWeiZengJia != 0) ? '获得修为&nbsp;+' + xiuWeiZengJia + '%<br/>' : '';
		$(child).append(allPropertyString());
	}
	compare.push({
		'qiXue': qiXue,
		'zhenQi': zhenQi,
		'yuanLi': yuanLi,
		'gongJi': gongJi,
		'fangYu': fangYu,
		'puGongMingZhong': puGongMingZhong,
		'puGongDuoShan': puGongDuoShan,
		'zhiMingShangHai': zhiMingShangHai,
		'baoJiLv': baoJiLv,
		'jiNengMingZhong': jiNengMingZhong,
		'jiNengDuoShan': jiNengDuoShan,
		'jianMianZhiMingLv': jianMianZhiMingLv,
		'jianMianZhiMingShangHai': jianMianZhiMingShangHai,
		'yuXian': yuXian,
		'yuMo': yuMo,
		'yuFo': yuFo,
		'xuanYun': xuanYun,
		'meiHuo': meiHuo,
		'xuRuo': xuRuo,
		'hunShui': hunShui,
		'dingShen': dingShen,
		'jianMianShangHai': jianMianShangHai,
		'wuShiJianMian': wuShiJianMian,
		'keXian': keXian,
		'keMo': keMo,
		'keFo': keFo,
		'keRen': keRen,
		'keShen': keShen,
		'keTian': keTian,
		'keCang': keCang,
		'keGuai': keGuai,
		'yaoLing': yaoLing,
		'cuiLing': cuiLing,
		'fuJiaPuGongShangHai': fuJiaPuGongShangHai,
		'jianMianPuGongShangHai': jianMianPuGongShangHai,
		'xiuWeiZengJia': xiuWeiZengJia,
		'duLingZengJia': duLingZengJia
	});
}
/*
function addPropertyDiv(obj) {
	var parent = $('<div class="personageCard" onclick="selectZhenLing(this,1)" onmousemove="mouseoverQueryCard(this)" onmouseout="mouseoutQueryCard(this)"></div>');
	parent.css({'top': top + 'px', 'left': (parseInt(left) - 10) + 'px'});
	obj.append(parent);
	var child = $('');
	parent.append(child);
	parent = $('<div class="magicWeaponCard" onclick="selectZhenLing(this,2)" onmousemove="mouseoverQueryCard(this)" onmouseout="mouseoutQueryCard(this)"></div>');
	parent.css({'top': (parseInt(top) + 120) + 'px', 'left': (parseInt(left) + 101) + 'px'});
	obj.append(parent);
	child = $('');
	parent.append(child);
}

function addPropertyDom(num) {
	var obj = $('#zhenCard');
	switch (parseInt(num)) {
		case 2:
			addCardDiv(obj);
			addCss();
			break;
		case 3:
			addCardDiv(obj);
			addCss();
			break;
		case 4:
			addCardDiv(obj);
			addCss();
			break;
		case 5:
			addCardDiv(obj);
			addCss();
			break;
		case 6:
			addCardDiv(obj);
			addCss();
			break;
		case 7:
			addCardDiv(obj);
			addCss();
			break;
		case 8:
			addCardDiv(obj);
			addCss();
			break;
	}
}


function clearCurrentProperty() {
		$('#shuXingXianShi').empty();
		var num = $('#shuXingXuanZe option:selected').val();
		addPropertyDom(num);
	}
}
*/