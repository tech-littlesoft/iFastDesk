---
layout: nav
title: iFastDesk 小讯云端·网址导航
description: iFastDesk 小讯云端网址导航，汇集常用搜索、办公学习与开发网站。查看 iFastDesk 小讯桌面站的产品介绍、下载与用户指南。
permalink: /
---

<section class="nav-searchwrap">
  <h1 class="nav-title">学习办公更高效<span class="en">iFastDesk 导航 · 小讯云端网址导航</span></h1>

  <form id="navSearch" class="nav-search" action="https://www.baidu.com/s" method="get" target="_blank" rel="noopener">
    <input type="text" id="navQ" name="wd" placeholder="搜索全网，或直接访问下方常用网站" aria-label="搜索" />
    <button type="submit">搜索</button>
  </form>
  <div class="nav-engines">
    <label><input type="radio" name="engine" value="baidu" checked /> 百度</label>
    <label><input type="radio" name="engine" value="google" /> 谷歌</label>
    <label><input type="radio" name="engine" value="bing" /> 必应</label>
    <label><input type="radio" name="engine" value="sogou" /> 搜狗</label>
    <label><input type="radio" name="engine" value="360" /> 360</label>
  </div>
  <div class="nav-hotwords">
    <span>热搜：</span>
    <a href="https://www.baidu.com/s?wd=今日天气" target="_blank" rel="noopener">今日天气</a>
    <a href="https://www.baidu.com/s?wd=微博热搜" target="_blank" rel="noopener">微博热搜</a>
    <a href="https://www.baidu.com/s?wd=股市行情" target="_blank" rel="noopener">股市行情</a>
    <a href="https://www.baidu.com/s?wd=快递查询" target="_blank" rel="noopener">快递查询</a>
    <a href="https://www.baidu.com/s?wd=在线翻译" target="_blank" rel="noopener">在线翻译</a>
    <a href="https://www.baidu.com/s?wd=电影排行榜" target="_blank" rel="noopener">电影排行榜</a>
    <a href="https://www.baidu.com/s?wd=AI工具" target="_blank" rel="noopener">AI 工具</a>
    <a href="https://www.baidu.com/s?wd=免费小说" target="_blank" rel="noopener">免费小说</a>
  </div>
</section>

<nav class="nav-cats" aria-label="分类导航">
  <a href="#cat-common">常用</a>
  <a href="#cat-video">影视</a>
  <a href="#cat-news">资讯</a>
  <a href="#cat-shop">购物</a>
  <a href="#cat-social">社交</a>
  <a href="#cat-music">音乐</a>
  <a href="#cat-tool">工具</a>
  <a href="#cat-mail">邮箱</a>
  <a href="#cat-dev">开发者</a>
  <a href="#cat-docs">编程文档</a>
  <a href="#cat-edu">教育</a>
  <a href="#cat-reading">阅读</a>
  <a href="#cat-fin">财经</a>
  <a href="#cat-game">游戏</a>
  <a href="#cat-work">AI 办公</a>
  <a href="#cat-life">生活服务</a>
  <a href="#cat-travel">出行</a>
  <a href="#cat-jobs">招聘</a>
</nav>

<section class="nav-feature">
  <div class="nav-feature-text">
    <span class="tag">桌面整理 · 办公效率工具</span>
    <h2><a href="{{ '/app/' | relative_url }}">{% include logo.html class="nav-feature-mark" %}{{ site.title | escape }}</a></h2>
    <p>常驻你屏幕边缘的悬浮工作台——鼠标移到角落即呼出，把文件管理、快捷访问、时光收纳收进一组悬浮卡片，让你的真实桌面永远干净、永远高效。</p>
    <ul>
      <li>悬浮呼出，零点击常驻</li>
      <li>3×3 卡片面板，自由定制</li>
      <li>原生文件操作，拖拽即复制移动</li>
      <li>秒进分屏，一切均在当前窗口内整理</li>
      <li>时光收纳，文件按时自动归集</li>
      <li>图标管理, 图标自由排序</li>
    </ul>
    <div class="nav-feature-cta">
      <a class="btn-primary" href="{{ '/app/' | relative_url }}">产品介绍与下载</a>
    </div>
  </div>
  <div class="nav-feature-media">
    <picture>
      <source type="image/webp" srcset="{{ '/assets/media/nav/promo-nine-cards-zh-800.webp' | relative_url }}" />
      <img src="{{ '/assets/media/nav/promo-nine-cards-zh-800.jpg' | relative_url }}" alt="iFastDesk 九宫格工作台宣传海报" width="800" height="600" loading="lazy" decoding="async" style="display:block;max-width:400px;margin-inline:auto;" />
    </picture>
  </div>
</section>

<div class="nav-body">
  <div class="nav-cat-grid">

    <section class="nav-card" id="cat-common">
      <h3>常用网站</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://www.baidu.com" label="百度" %}
        {% include nav-site-link.html url="https://www.taobao.com" label="淘宝" %}
        {% include nav-site-link.html url="https://www.jd.com" label="京东" %}
        {% include nav-site-link.html url="https://weibo.com" label="微博" %}
        {% include nav-site-link.html url="https://www.zhihu.com" label="知乎" %}
        {% include nav-site-link.html url="https://www.bilibili.com" label="哔哩哔哩" %}
        {% include nav-site-link.html url="https://www.douyin.com" label="抖音" %}
        {% include nav-site-link.html url="https://music.163.com" label="网易云音乐" %}
        {% include nav-site-link.html url="https://v.qq.com" label="腾讯视频" %}
        {% include nav-site-link.html url="https://mail.qq.com" label="QQ 邮箱" %}
        {% include nav-site-link.html url="https://www.amap.com" label="高德地图" %}
        {% include nav-site-link.html url="https://www.12306.cn" label="12306" %}
        {% include nav-site-link.html url="https://www.ctrip.com" label="携程" %}
        {% include nav-site-link.html url="https://www.tmall.com" label="天猫" %}
      </div>
    </section>

    <section class="nav-card" id="cat-video">
      <h3>影视娱乐</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://v.qq.com" label="腾讯视频" %}
        {% include nav-site-link.html url="https://www.iqiyi.com" label="爱奇艺" %}
        {% include nav-site-link.html url="https://www.youku.com" label="优酷" %}
        {% include nav-site-link.html url="https://www.mgtv.com" label="芒果 TV" %}
        {% include nav-site-link.html url="https://tv.sohu.com" label="搜狐视频" %}
        {% include nav-site-link.html url="https://www.miguvideo.com" label="咪咕视频" %}
        {% include nav-site-link.html url="https://www.kuaishou.com" label="快手" %}
        {% include nav-site-link.html url="https://www.ixigua.com" label="西瓜视频" %}
      </div>
    </section>

    <section class="nav-card" id="cat-news">
      <h3>新闻资讯</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://www.toutiao.com" label="今日头条" %}
        {% include nav-site-link.html url="https://s.weibo.com/top/summary" label="微博热搜" %}
        {% include nav-site-link.html url="https://www.zhihu.com/hot" label="知乎热榜" %}
        {% include nav-site-link.html url="https://top.baidu.com/board?tab=realtime" label="百度热搜" %}
        {% include nav-site-link.html url="https://36kr.com" label="36 氪" %}
        {% include nav-site-link.html url="https://sspai.com" label="少数派" %}
        {% include nav-site-link.html url="https://www.thepaper.cn" label="澎湃新闻" %}
        {% include nav-site-link.html url="http://www.news.cn" label="新华网" %}
        {% include nav-site-link.html url="https://www.people.com.cn" label="人民网" %}
        {% include nav-site-link.html url="https://www.cctv.com" label="央视网" %}
        {% include nav-site-link.html url="https://www.ifeng.com" label="凤凰网" %}
      </div>
    </section>

    <section class="nav-card" id="cat-shop">
      <h3>购物</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://www.taobao.com" label="淘宝" %}
        {% include nav-site-link.html url="https://www.tmall.com" label="天猫" %}
        {% include nav-site-link.html url="https://www.jd.com" label="京东" %}
        {% include nav-site-link.html url="https://www.pinduoduo.com" label="拼多多" %}
        {% include nav-site-link.html url="https://www.suning.com" label="苏宁易购" %}
        {% include nav-site-link.html url="https://www.vip.com" label="唯品会" %}
        {% include nav-site-link.html url="https://www.dangdang.com" label="当当网" %}
        {% include nav-site-link.html url="https://www.meituan.com" label="美团" %}
        {% include nav-site-link.html url="https://www.mi.com" label="小米商城" %}
        {% include nav-site-link.html url="https://www.1688.com" label="1688" %}
        {% include nav-site-link.html url="https://you.163.com" label="网易严选" %}
      </div>
    </section>

    <section class="nav-card" id="cat-social">
      <h3>社交</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://wx.qq.com" label="微信网页版" %}
        {% include nav-site-link.html url="https://weibo.com" label="微博" %}
        {% include nav-site-link.html url="https://im.qq.com" label="QQ" %}
        {% include nav-site-link.html url="https://www.zhihu.com" label="知乎" %}
        {% include nav-site-link.html url="https://www.douban.com" label="豆瓣" %}
        {% include nav-site-link.html url="https://tieba.baidu.com" label="百度贴吧" %}
        {% include nav-site-link.html url="https://www.immomo.com" label="陌陌" %}
        {% include nav-site-link.html url="https://www.xiaohongshu.com" label="小红书" %}
        {% include nav-site-link.html url="https://www.hupu.com" label="虎扑" %}
      </div>
    </section>

    <section class="nav-card" id="cat-music">
      <h3>音乐电台</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://music.163.com" label="网易云音乐" %}
        {% include nav-site-link.html url="https://y.qq.com" label="QQ 音乐" %}
        {% include nav-site-link.html url="https://www.kugou.com" label="酷狗音乐" %}
        {% include nav-site-link.html url="https://www.kuwo.cn" label="酷我音乐" %}
        {% include nav-site-link.html url="https://music.migu.cn" label="咪咕音乐" %}
        {% include nav-site-link.html url="https://www.ximalaya.com" label="喜马拉雅" %}
        {% include nav-site-link.html url="https://www.qingting.fm" label="蜻蜓 FM" %}
        {% include nav-site-link.html url="https://music.douyin.com" label="汽水音乐" %}
        {% include nav-site-link.html url="https://www.lizhi.fm" label="荔枝" %}
      </div>
    </section>

    <section class="nav-card" id="cat-tool">
      <h3>实用工具</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://fanyi.baidu.com" label="百度翻译" %}
        {% include nav-site-link.html url="https://translate.google.com" label="谷歌翻译" %}
        {% include nav-site-link.html url="https://www.weather.com.cn" label="天气" %}
        {% include nav-site-link.html url="https://www.kuaidi100.com" label="快递查询" %}
        {% include nav-site-link.html url="https://www.ip138.com" label="IP 查询" %}
        {% include nav-site-link.html url="https://www.amap.com" label="高德地图" %}
        {% include nav-site-link.html url="https://smallpdf.com" label="在线 PDF" %}
        {% include nav-site-link.html url="https://cli.im" label="二维码" %}
      </div>
    </section>

    <section class="nav-card" id="cat-mail">
      <h3>邮箱</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://mail.163.com" label="网易邮箱" %}
        {% include nav-site-link.html url="https://mail.qq.com" label="QQ 邮箱" %}
        {% include nav-site-link.html url="https://mail.aliyun.com" label="阿里邮箱" %}
        {% include nav-site-link.html url="https://outlook.live.com" label="Outlook" %}
        {% include nav-site-link.html url="https://mail.google.com" label="Gmail" %}
        {% include nav-site-link.html url="https://www.139.com" label="139 邮箱" %}
      </div>
    </section>

    <section class="nav-card" id="cat-dev">
      <h3>开发者</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://github.com" label="GitHub" %}
        {% include nav-site-link.html url="https://stackoverflow.com" label="Stack Overflow" %}
        {% include nav-site-link.html url="https://juejin.cn" label="掘金" %}
        {% include nav-site-link.html url="https://www.csdn.net" label="CSDN" %}
        {% include nav-site-link.html url="https://gitlab.com" label="GitLab" %}
      </div>
    </section>

    <section class="nav-card" id="cat-docs">
      <h3>编程文档</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://developer.mozilla.org" label="MDN" %}
        {% include nav-site-link.html url="https://www.runoob.com" label="菜鸟教程" %}
        {% include nav-site-link.html url="https://www.w3school.com.cn" label="W3School" %}
        {% include nav-site-link.html url="https://learn.microsoft.com/zh-cn/" label="微软 Learn" %}
        {% include nav-site-link.html url="https://docs.python.org/zh-cn/3/" label="Python 文档" %}
      </div>
    </section>

    <section class="nav-card" id="cat-edu">
      <h3>学习教育</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://www.icourse163.org" label="中国大学 MOOC" %}
        {% include nav-site-link.html url="https://open.163.com" label="网易公开课" %}
        {% include nav-site-link.html url="https://www.xuetangx.com" label="学堂在线" %}
        {% include nav-site-link.html url="https://www.bilibili.com/v/knowledge" label="B 站学习" %}
        {% include nav-site-link.html url="https://www.khanacademy.org" label="可汗学院" %}
      </div>
    </section>

    <section class="nav-card" id="cat-reading">
      <h3>阅读与知识</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://weread.qq.com" label="微信读书" %}
        {% include nav-site-link.html url="https://book.douban.com/" label="豆瓣读书" %}
        {% include nav-site-link.html url="https://www.nlc.cn/" label="国家图书馆" %}
        {% include nav-site-link.html url="https://baike.baidu.com/" label="百度百科" %}
      </div>
    </section>

    <section class="nav-card" id="cat-fin">
      <h3>财经</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://www.eastmoney.com" label="东方财富" %}
        {% include nav-site-link.html url="https://www.10jqka.com.cn" label="同花顺" %}
        {% include nav-site-link.html url="https://xueqiu.com" label="雪球" %}
        {% include nav-site-link.html url="https://www.hexun.com" label="和讯" %}
        {% include nav-site-link.html url="https://finance.sina.com.cn" label="新浪财经" %}
      </div>
    </section>

    <section class="nav-card" id="cat-game">
      <h3>游戏</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://store.steampowered.com" label="Steam" %}
        {% include nav-site-link.html url="https://www.4399.com" label="4399" %}
        {% include nav-site-link.html url="https://game.qq.com" label="腾讯游戏" %}
        {% include nav-site-link.html url="https://game.163.com" label="网易游戏" %}
        {% include nav-site-link.html url="https://www.7k7k.com" label="7k7k" %}
        {% include nav-site-link.html url="https://www.gamersky.com" label="游民星空" %}
      </div>
    </section>

    <section class="nav-card" id="cat-travel">
      <h3>出行与旅行</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://map.baidu.com" label="百度地图" %}
        {% include nav-site-link.html url="https://www.didiglobal.com" label="滴滴出行" %}
        {% include nav-site-link.html url="https://www.qunar.com" label="去哪儿" %}
        {% include nav-site-link.html url="https://www.ly.com" label="同程旅行" %}
        {% include nav-site-link.html url="https://www.fliggy.com" label="飞猪" %}
        {% include nav-site-link.html url="https://www.12306.cn/" label="铁路 12306" %}
        {% include nav-site-link.html url="https://www.ctrip.com/" label="携程" %}
      </div>
    </section>

    <section class="nav-card" id="cat-jobs">
      <h3>招聘与求职</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://www.zhipin.com" label="BOSS 直聘" %}
        {% include nav-site-link.html url="https://www.zhaopin.com" label="智联招聘" %}
        {% include nav-site-link.html url="https://www.51job.com" label="前程无忧" %}
        {% include nav-site-link.html url="https://www.liepin.com/" label="猎聘" %}
        {% include nav-site-link.html url="https://www.lagou.com/" label="拉勾" %}
      </div>
    </section>

  </div>

  <aside class="nav-hotlist" aria-labelledby="nav-hot-title">
    <h3 id="nav-hot-title">今日热榜</h3>
    <ol>
      <li>{% include nav-site-link.html url="https://s.weibo.com/top/summary" label="微博热搜榜" %}</li>
      <li>{% include nav-site-link.html url="https://www.zhihu.com/hot" label="知乎热榜" %}</li>
      <li>{% include nav-site-link.html url="https://top.baidu.com/board?tab=realtime" label="百度实时热搜" %}</li>
      <li>{% include nav-site-link.html url="https://www.toutiao.com" label="今日头条" %}</li>
      <li>{% include nav-site-link.html url="https://www.bilibili.com/v/popular/all" label="B 站热门" %}</li>
      <li>{% include nav-site-link.html url="https://www.douyin.com" label="抖音热点" %}</li>
      <li>{% include nav-site-link.html url="https://www.douban.com" label="豆瓣榜单" %}</li>
      <li>{% include nav-site-link.html url="https://36kr.com" label="36 氪热门" %}</li>
    </ol>
    <a class="more" href="https://www.baidu.com/s?wd=热榜" target="_blank" rel="noopener">查看更多热榜 ›</a>
  </aside>

  <div class="nav-side-stack">
    <section class="nav-card" id="cat-work">
      <h3>AI 与办公</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://www.doubao.com" label="豆包" %}
        {% include nav-site-link.html url="https://chat.deepseek.com" label="DeepSeek" %}
        {% include nav-site-link.html url="https://www.qianwen.com" label="千问" %}
        {% include nav-site-link.html url="https://yuanbao.tencent.com" label="腾讯元宝" %}
        {% include nav-site-link.html url="https://www.kimi.com" label="Kimi" %}
        {% include nav-site-link.html url="https://www.wps.cn" label="WPS" %}
        {% include nav-site-link.html url="https://www.feishu.cn" label="飞书" %}
        {% include nav-site-link.html url="https://www.dingtalk.com" label="钉钉" %}
        {% include nav-site-link.html url="https://docs.qq.com" label="腾讯文档" %}
        {% include nav-site-link.html url="https://shimo.im" label="石墨文档" %}
        {% include nav-site-link.html url="https://pan.baidu.com" label="百度网盘" %}
        {% include nav-site-link.html url="https://www.alipan.com" label="阿里云盘" %}
        {% include nav-site-link.html url="https://pan.quark.cn" label="夸克网盘" %}
        {% include nav-site-link.html url="https://www.kdocs.cn" label="金山文档" %}
      </div>
    </section>

    <section class="nav-card" id="cat-life">
      <h3>生活服务</h3>
      <div class="nav-links">
        {% include nav-site-link.html url="https://www.dianping.com" label="大众点评" %}
        {% include nav-site-link.html url="https://www.ele.me" label="饿了么" %}
        {% include nav-site-link.html url="https://www.ke.com" label="贝壳找房" %}
        {% include nav-site-link.html url="https://www.anjuke.com" label="安居客" %}
        {% include nav-site-link.html url="https://gjzwfw.www.gov.cn" label="国家政务服务平台" %}
        {% include nav-site-link.html url="https://www.weather.com.cn" label="中国天气网" %}
      </div>
    </section>
  </div>
</div>

<script>
  (function () {
    var form = document.getElementById('navSearch');
    var q = document.getElementById('navQ');
    var map = {
      baidu:  { action: 'https://www.baidu.com/s',        name: 'wd' },
      google: { action: 'https://www.google.com/search',   name: 'q' },
      bing:   { action: 'https://www.bing.com/search',     name: 'q' },
      sogou:  { action: 'https://www.sogou.com/web',       name: 'query' },
      '360':  { action: 'https://www.so.com/s',           name: 'q' }
    };
    document.querySelectorAll('input[name=engine]').forEach(function (r) {
      r.addEventListener('change', function () {
        if (!r.checked) return;
        var cfg = map[r.value];
        if (cfg) { form.action = cfg.action; q.name = cfg.name; }
      });
    });
  })();
</script>
