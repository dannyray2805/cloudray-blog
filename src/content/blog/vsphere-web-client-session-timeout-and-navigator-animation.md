---
title: "vSphere Web Client – session timeout and navigator animation"
pubDate: 2014-07-25
description: "While working using vSphere 5.5 Web Client, the session logs you out after a specific time period, in other words, the session timed out and you need to re-login back. This is good from a specific perspective so for users this is good to have but for admins this is surely a irrit"
category: "Enterprise Virtualization"
tags: ["vSphere 5","vSphere"]
draft: false
---

<address>While working using vSphere 5.5 Web Client, the session logs you out after a specific time period, in other words, the session timed out and you need to re-login back. This is good from a specific perspective so for users this is good to have but for admins this is surely a irritation. So thought will share quick steps to set a timeout value.</address>
<address><strong>Two ways to prevent the web client session timeout either for specific time period or forever:</strong></address>
<address>1) Un-comment (enable, by default disabled) session.timeout = ??? (To set a value in minutes e.g. 60, 120, OR To set the client to never time out, specify a negative value e.g. -6, 0)</address>
<address>
<div>
<pre><span style="color:#010101;font-family:'Courier New';"># Session timeout in minutes, default 120
</span>session.timeout = 120</pre>
</div>
</address>
<address>2) Un-comment (enable, by default disabled) refresh.rate = ??? (set a value in seconds e.g. 600 etc.)</address>
<address>
<div>
<pre><span style="color:#010101;font-family:'Courier New';"># This value configures the refresh rate of the client, in seconds.By default, auto-refresh is disabled.  Enabling it can severely alter the scale characteristics of the client.
</span># If auto-refresh is enabled, it will prevent the session from automatically logging out.
#refresh.rate = 600</pre>
</div>
</address>
<address><strong>Steps to enable or modify the session timeout value:</strong></address>
<address>1) Login (RDP) to your vCenter Server as administrator and navigate to the below path:  (Windows 2008/2012)</address>
<address><em>C:\ProgramData\VMware\vSphere Web Client</em></address>
<address><em>OR</em></address>
<address><em>Start &gt; Run &gt; Type : %ALLUSERSPROFILE%\VMware\vSphere Web Client and hit enter</em></address>
<address><a href="/cloudray-blog/assets/wordpress/2014/07/wc1.png"><img loading="lazy" data-attachment-id="1915" data-permalink="/cloudray-blog/assets/wordpress/2014/07/wc1.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/wc1.png" data-orig-size="763,306" data-comments-opened="1" data-image-title="wc1" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/wc1.png" class="alignnone size-medium wp-image-1915" src="/cloudray-blog/assets/wordpress/2014/07/wc1.png" alt="wc1" width="300" height="120" srcset="/cloudray-blog/assets/wordpress/2014/07/wc1.png 300w, /cloudray-blog/assets/wordpress/2014/07/wc1.png 600w, /cloudray-blog/assets/wordpress/2014/07/wc1.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a></address>
<address>
<div>2) Open (Open with&#8230;) the webclient.properties using wordpad or notepad. You may see the below line a hash (#).</div>
</address>
<address><a href="/cloudray-blog/assets/wordpress/2014/07/wc2.png"><img loading="lazy" data-attachment-id="1914" data-permalink="/cloudray-blog/assets/wordpress/2014/07/wc2.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/wc2.png" data-orig-size="396,402" data-comments-opened="1" data-image-title="wc2" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/wc2.png" class="alignnone size-medium wp-image-1914" src="/cloudray-blog/assets/wordpress/2014/07/wc2.png" alt="wc2" width="295" height="300" srcset="/cloudray-blog/assets/wordpress/2014/07/wc2.png 295w, /cloudray-blog/assets/wordpress/2014/07/wc2.png 148w, /cloudray-blog/assets/wordpress/2014/07/wc2.png 396w" sizes="auto, (max-width: 295px) 100vw, 295px" /></a></address>
<address>In case not, then simply add the following line to the file: </address>
<address>session.timeout = value</address>
<address>where value is the timeout value in minutes.</address>
<address>For example, to set the timeout value to 60 minutes, add the line: </address>
<address>session.timeout = 60</address>
<address><strong>NOTE:</strong> By default, you may see the &#8216;#&#8217; (hash) exists before the start of the line &#8216;session.timeout = 120). As per KB <a href="http://kb.vmware.com/selfservice/microsites/search.do?language=en_US&amp;amp;amp;amp;cmd=displayKC&amp;amp;amp;amp;externalId=2040626">2040626</a> &#8220;<b>Note: </b>If the line already exists, verify that the line does not contain a hash (#).&#8221; Therefore, ensure the # is deleted and set a value based on your requirement. Either keep the default i.e. 120 or any other value or simple enter 0 (zero) to set the web client to never time out.</address>
<address>3) Restart the VMware vSphere Web Client service.</address>
<address> </address>
<address><span style="text-decoration:underline;"><strong>On a side note</strong></span>, just wanted to share that initially you may get confused with vCenter Server timeout settings. This timeout setting is related to any operations and tasks performed by vCenter Server, either initiated by admin or system. Default value for Normal operations is 30 minutes and Long operations is 120 minutes. Below are the screen captures for your reference:</address>
<address><a href="/cloudray-blog/assets/wordpress/2014/07/wc3.png"><img loading="lazy" data-attachment-id="1918" data-permalink="/cloudray-blog/assets/wordpress/2014/07/wc3.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/wc3.png" data-orig-size="1121,456" data-comments-opened="1" data-image-title="wc3" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/wc3.png" class="alignnone size-medium wp-image-1918" src="/cloudray-blog/assets/wordpress/2014/07/wc3.png" alt="wc3" width="300" height="122" srcset="/cloudray-blog/assets/wordpress/2014/07/wc3.png 300w, /cloudray-blog/assets/wordpress/2014/07/wc3.png 600w, /cloudray-blog/assets/wordpress/2014/07/wc3.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a> <a href="/cloudray-blog/assets/wordpress/2014/07/wc4.png"><img loading="lazy" data-attachment-id="1919" data-permalink="/cloudray-blog/assets/wordpress/2014/07/wc4.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/wc4.png" data-orig-size="969,319" data-comments-opened="1" data-image-title="wc4" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/wc4.png" class="alignnone size-medium wp-image-1919" src="/cloudray-blog/assets/wordpress/2014/07/wc4.png" alt="wc4" width="300" height="98" srcset="/cloudray-blog/assets/wordpress/2014/07/wc4.png 300w, /cloudray-blog/assets/wordpress/2014/07/wc4.png 600w, /cloudray-blog/assets/wordpress/2014/07/wc4.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a></address>
<address> </address>
<address><strong>Other settings/features that you can enable/modify for web client:</strong></address>
<div></div>
<div>Disable sliding animation of the navigator pane:</div>
<div>
<div>Navigator pane has an animation feature when enabled will let you change inventory views horizontally instead of browsing through the hierarchy. By default, this feature is disabled in 5.5. Basically with a single click you can view the following views:  <strong>History &gt; Home &gt; vCenter </strong></div>
<div><a href="/cloudray-blog/assets/wordpress/2014/07/wc11.png"><img loading="lazy" data-attachment-id="1933" data-permalink="/cloudray-blog/assets/wordpress/2014/07/wc11.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/wc11.png" data-orig-size="192,179" data-comments-opened="1" data-image-title="wc11" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/wc11.png" class="alignnone size-full wp-image-1933" src="/cloudray-blog/assets/wordpress/2014/07/wc11.png" alt="wc11" width="192" height="179" srcset="/cloudray-blog/assets/wordpress/2014/07/wc11.png 192w, /cloudray-blog/assets/wordpress/2014/07/wc11.png 150w" sizes="auto, (max-width: 192px) 100vw, 192px" /></a><a href="/cloudray-blog/assets/wordpress/2014/07/wc7.png"><img loading="lazy" data-attachment-id="1931" data-permalink="/cloudray-blog/assets/wordpress/2014/07/wc7.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/wc7.png" data-orig-size="327,536" data-comments-opened="1" data-image-title="wc7" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/wc7.png" class="alignnone size-medium wp-image-1931" src="/cloudray-blog/assets/wordpress/2014/07/wc7.png" alt="wc7" width="183" height="300" srcset="/cloudray-blog/assets/wordpress/2014/07/wc7.png 183w, /cloudray-blog/assets/wordpress/2014/07/wc7.png 92w, /cloudray-blog/assets/wordpress/2014/07/wc7.png 327w" sizes="auto, (max-width: 183px) 100vw, 183px" /></a>  <a href="/cloudray-blog/assets/wordpress/2014/07/wc8.png"><img loading="lazy" data-attachment-id="1932" data-permalink="/cloudray-blog/assets/wordpress/2014/07/wc8.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/wc8.png" data-orig-size="346,541" data-comments-opened="1" data-image-title="wc8" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/wc8.png" class="alignnone size-medium wp-image-1932" src="/cloudray-blog/assets/wordpress/2014/07/wc8.png" alt="wc8" width="191" height="300" srcset="/cloudray-blog/assets/wordpress/2014/07/wc8.png 191w, /cloudray-blog/assets/wordpress/2014/07/wc8.png 96w, /cloudray-blog/assets/wordpress/2014/07/wc8.png 346w" sizes="auto, (max-width: 191px) 100vw, 191px" /></a></div>
<address> </address>
<address>When Navigator animation is disabled: (default in 5.5)</address>
<div>
<pre># Disable sliding animation of the navigator pane.
#navigator.disableAnimation = true</pre>
</div>
<div><a href="/cloudray-blog/assets/wordpress/2014/07/wc10.png"><img loading="lazy" data-attachment-id="1934" data-permalink="/cloudray-blog/assets/wordpress/2014/07/wc10.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/wc10.png" data-orig-size="259,361" data-comments-opened="1" data-image-title="wc10" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/wc10.png" class="alignnone size-medium wp-image-1934" src="/cloudray-blog/assets/wordpress/2014/07/wc10.png" alt="wc10" width="215" height="300" srcset="/cloudray-blog/assets/wordpress/2014/07/wc10.png 215w, /cloudray-blog/assets/wordpress/2014/07/wc10.png 108w, /cloudray-blog/assets/wordpress/2014/07/wc10.png 259w" sizes="auto, (max-width: 215px) 100vw, 215px" /></a></div>
<address> </address>
<address>When Navigator animation is enabled:</address>
<address>
<pre># Disable sliding animation of the navigator pane.
navigator.disableAnimation = false</pre>
</address>
<div><a href="/cloudray-blog/assets/wordpress/2014/07/wc9.png"><img loading="lazy" data-attachment-id="1935" data-permalink="/cloudray-blog/assets/wordpress/2014/07/wc9.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/wc9.png" data-orig-size="192,179" data-comments-opened="1" data-image-title="wc9" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/wc9.png" class="alignnone size-full wp-image-1935" src="/cloudray-blog/assets/wordpress/2014/07/wc9.png" alt="wc9" width="192" height="179" srcset="/cloudray-blog/assets/wordpress/2014/07/wc9.png 192w, /cloudray-blog/assets/wordpress/2014/07/wc9.png 150w" sizes="auto, (max-width: 192px) 100vw, 192px" /></a></div>
<address>Just to note, you may get confused with the following views. These are default behavior (unpin/pin) and cannot be modified from web client properties file. Below are the screen captures for your reference:</address>
<address><a href="/cloudray-blog/assets/wordpress/2014/07/wc51.png"><img loading="lazy" data-attachment-id="1928" data-permalink="/cloudray-blog/assets/wordpress/2014/07/wc51.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/wc51.png" data-orig-size="1083,540" data-comments-opened="1" data-image-title="wc5" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/wc51.png" class="alignnone wp-image-1928 size-medium" src="/cloudray-blog/assets/wordpress/2014/07/wc51.png" alt="" width="300" height="149" srcset="/cloudray-blog/assets/wordpress/2014/07/wc51.png 300w, /cloudray-blog/assets/wordpress/2014/07/wc51.png 600w, /cloudray-blog/assets/wordpress/2014/07/wc51.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a> <a href="/cloudray-blog/assets/wordpress/2014/07/wc6.png"><img loading="lazy" data-attachment-id="1926" data-permalink="/cloudray-blog/assets/wordpress/2014/07/wc6.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/wc6.png" data-orig-size="1084,544" data-comments-opened="1" data-image-title="wc6" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/wc6.png" class="alignnone size-medium wp-image-1926" src="/cloudray-blog/assets/wordpress/2014/07/wc6.png" alt="wc6" width="300" height="150" srcset="/cloudray-blog/assets/wordpress/2014/07/wc6.png 300w, /cloudray-blog/assets/wordpress/2014/07/wc6.png 600w, /cloudray-blog/assets/wordpress/2014/07/wc6.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a></address>
<address> Usability : Use the <span id="PRODUCTNAME_74976E93F0B4435BA09BFF83D6FBD111">vSphere Web Client</span> Navigator &#8211; <a title="Use the vSphere Web Client Navigator" href="http://pubs.vmware.com/vsphere-55/index.jsp#com.vmware.vsphere.vcenterhost.doc/GUID-C29138BE-77AD-40D6-B0E5-2FCD49813056.html" target="_blank">documentation center</a> </address>
<div></div>
<div>Show faceted UI:</div>
<div>
<div>
<pre><span style="color:#010101;font-family:'Courier New';"># Show faceted UI
</span>#feature.facetedSearch.enabled = true</pre>
</div>
</div>
<div>
<div>Smart-card authentication support:</div>
<div>
<pre><span style="color:#010101;font-family:'Courier New';">#Enable this setting for smart-card authentication support. An example of an SPN value is: host/{sso-fqdn}
</span>#sspi.spn = value
#Enable this setting to prevent all methods but smart card authentication
#smartcard.only = true</pre>
<address> <strong>References:</strong></address>
<address>Configure the <span id="PRODUCTNAME_74976E93F0B4435BA09BFF83D6FBD111">vSphere Web Client</span> Timeout Value &#8211; <a title="Configure the vSphere Web Client Timeout Value" href="http://pubs.vmware.com/vsphere-55/index.jsp?topic=%2Fcom.vmware.vsphere.vcenterhost.doc%2FGUID-975412DE-CDCB-49A1-8E2A-0965325D33A5.html" target="_blank">documentation center</a></address>
<address>Increasing the vSphere Web Client session timeout period (<a title="Increasing the vSphere Web Client session timeout period (2040626)" href="http://kb.vmware.com/selfservice/microsites/search.do?language=en_US&amp;cmd=displayKC&amp;externalId=2040626" target="_blank">2040626</a>)</address>
<address class="page-title">My top 5 favorite enhancements to the new vSphere Web Client 5.5 &#8211; <a title="My top 5 favorite enhancements to the new vSphere Web Client 5.5" href="http://www.virtuallyghetto.com/2013/09/my-top-5-favorite-enhancements-to-new.html" target="_blank">virtuallyGhetto</a></address>
</div>
</div>
</div>
