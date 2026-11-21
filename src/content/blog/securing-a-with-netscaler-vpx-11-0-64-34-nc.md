---
title: "Securing A+ with NetScaler VPX 11.0 64.34.nc"
pubDate: 2016-04-25
description: "All traffic will pass through the NetScaler appliance which is secured using HTTPS on 443! Yeah that’s correct! Oh wait, what’s the security team’s audit report stating – my netscaler is not secured it has several gaps found. Hmm yeah thats correct, I have come across several dep"
category: "Enterprise Virtualization"
tags: []
draft: false
---

<p>All traffic will pass through the NetScaler appliance which is secured using HTTPS on 443! Yeah that&#8217;s correct! Oh wait, what&#8217;s the security team&#8217;s audit report stating &#8211; my netscaler is not secured it has several gaps found.</p>
<p>Hmm yeah thats correct, I have come across several deployments in my experience where consultants completely miss to secure the netscaler gateway hosting various services such as Exchange/CAS, ADFS SSON, reverse proxy for several web apps, content switching &#8230;..list goes on which are vulnerable to various attacks! Enough said,</p>
<p>With this blog, I share my experience with you on how to efficiently secure NetScaler to score A+ on the security report radar!</p>
<p><strong>Couple of reasons for writing the blogs are:</strong></p>
<ul>
<li>NetScaler VPX has some limitations around ciphers and hence scoring A+ is a bit tricky</li>
<li>Different build/version of NetScaler requires different ways to obtain higher grades</li>
</ul>
<p><strong>Note:</strong></p>
<p>As per Citrix documentation, <a href="http://docs.citrix.com/en-us/netscaler/11/traffic-management/ssl/customize-ssl-config/config-ecdhe-ciphers.html">http://docs.citrix.com/en-us/netscaler/11/traffic-management/ssl/customize-ssl-config/config-ecdhe-ciphers.html</a> &#8211; The following table lists the ciphers supported on VPX instances and MPX appliances.</p>
<p>However note that for NetScaler 11.0 64.34.nc build, cipher <em>AES-GCM\SHA2 is NOT supported and hence needs to be removed as part of the A+ steps as mentioned at a later step in this blog:</em></p>
<div style="direction:ltr;">
<table style="direction:ltr;border-collapse:collapse;border:1pt solid #A3A3A3;" border="1" cellspacing="0" cellpadding="0">
<tbody>
<tr>
<td style="background-color:#d7d7d7;vertical-align:top;width:2.7597in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;"><span style="font-weight:bold;">Cipher Suite</span></p>
</td>
<td style="background-color:#d7d7d7;vertical-align:top;width:.6673in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;"><span style="font-weight:bold;">VPX</span></p>
</td>
<td style="background-color:#d7d7d7;vertical-align:top;width:.5in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;"><span style="font-weight:bold;">MPX</span></p>
</td>
</tr>
<tr>
<td style="background-color:#eeeeee;vertical-align:top;width:2.7597in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">TLS1-ECDHE-RSA-RC4-SHA</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.6673in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">YES</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.5in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">YES</p>
</td>
</tr>
<tr>
<td style="background-color:#eeeeee;vertical-align:top;width:2.7597in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">TLS1-ECDHE-RSA-DES-CBC3-SHA</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.6673in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">YES</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.5in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">YES</p>
</td>
</tr>
<tr>
<td style="background-color:#eeeeee;vertical-align:top;width:2.7597in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">TLS1-ECDHE-RSA-AES128-SHA</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.6673in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">YES</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.5in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">YES</p>
</td>
</tr>
<tr>
<td style="background-color:#eeeeee;vertical-align:top;width:2.7597in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">TLS1-ECDHE-RSA-AES256-SHA</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.6673in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">YES</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.5in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">YES</p>
</td>
</tr>
<tr>
<td style="background-color:#eeeeee;vertical-align:top;width:2.7791in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">TLS1.2-ECDHE-RSA-AES128-GCM-SHA256</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.6673in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">NO</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.5in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">YES</p>
</td>
</tr>
<tr>
<td style="background-color:#eeeeee;vertical-align:top;width:2.7791in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">TLS1.2-ECDHE-RSA-AES256-GCM-SHA384</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.6673in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">NO</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.5in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">YES</p>
</td>
</tr>
<tr>
<td style="background-color:#eeeeee;vertical-align:top;width:2.7597in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">TLS1.2-ECDHE-RSA-AES-128-SHA256</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.6673in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">NO</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.5in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">YES</p>
</td>
</tr>
<tr>
<td style="background-color:#eeeeee;vertical-align:top;width:2.7597in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">TLS1.2-ECDHE-RSA-AES-256-SHA384</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.6673in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">NO</p>
</td>
<td style="background-color:#eeeeee;vertical-align:top;width:.5in;padding:4pt;border:1pt solid #A3A3A3;">
<p style="margin:0;font-family:Calibri;font-size:11pt;">YES</p>
</td>
</tr>
</tbody>
</table>
</div>
<p><strong>Steps taken on the NetScaler VPX 11.0 64.34.nc:</strong></p>
<ul>
<li>Perfect Forward Secrecy (PFC) has been configured</li>
</ul>
<p>Perfect Forward Secrecy protect a session from being decrypted when server key became compromised. For more details, <a href="https://en.wikipedia.org/wiki/Forward_secrecy">https://en.wikipedia.org/wiki/Forward_secrecy</a></p>
<p><em><span style="background:white;">Configure Diffie-Hellman key (Perfect Forward Secrecy):</span></em></p>
<p><span style="background:white;">Navigate to </span><span style="font-weight:bold;background:white;">Traffic Management</span><span style="background:white;"> &gt;</span><span style="font-weight:bold;background:white;"> Load Balancing</span><span style="background:white;"> &gt; </span><span style="font-weight:bold;background:white;">SSL</span><span style="background:white;">.</span></p>
<p><span style="background:white;">Go To </span><span style="font-weight:bold;background:white;">Tools</span><span style="background:white;"> &gt; </span><span style="font-weight:bold;background:white;">Create Diffie-Hellman (DH) key.</span></p>
<p><a href="/cloudray-blog/assets/wordpress/2016/04/ns1.png" rel="attachment wp-att-2059"><img loading="lazy" data-attachment-id="2059" data-permalink="/cloudray-blog/assets/wordpress/2016/04/ns1.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/04/ns1.png" data-orig-size="186,40" data-comments-opened="1" data-image-title="ns1" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2016/04/ns1.png" class="alignnone size-full wp-image-2059" src="/cloudray-blog/assets/wordpress/2016/04/ns1.png" alt="ns1" width="186" height="40" srcset="/cloudray-blog/assets/wordpress/2016/04/ns1.png 186w, /cloudray-blog/assets/wordpress/2016/04/ns1.png 150w" sizes="auto, (max-width: 186px) 100vw, 186px" /></a></p>
<p>DH Path: /nsconfig/ssl/dhkey2048.key</p>
<ul>
<li>Size: 2048</li>
<li>DH Generator: 2</li>
</ul>
<p style="margin:0;margin-left:.375in;"><a href="/cloudray-blog/assets/wordpress/2016/04/ns2.png" rel="attachment wp-att-2060"><img loading="lazy" data-attachment-id="2060" data-permalink="/cloudray-blog/assets/wordpress/2016/04/ns2.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/04/ns2.png" data-orig-size="401,342" data-comments-opened="1" data-image-title="ns2" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2016/04/ns2.png" class="alignnone wp-image-2060 size-full" src="/cloudray-blog/assets/wordpress/2016/04/ns2.png" alt="ns2" width="401" height="342" srcset="/cloudray-blog/assets/wordpress/2016/04/ns2.png 401w, /cloudray-blog/assets/wordpress/2016/04/ns2.png 150w, /cloudray-blog/assets/wordpress/2016/04/ns2.png 300w" sizes="auto, (max-width: 401px) 100vw, 401px" /></a></p>
<p><em>Configure DH:</em></p>
<p>Navigate to <strong>NetScaler Gateway </strong>&gt; <strong>Virtual Servers</strong>.</p>
<p>Edit your vServer and go to <strong>SSL Parameters</strong>. Check <strong>Enable DH Param</strong>.</p>
<p>Browse to the previously created <em>DH Key</em>.</p>
<p style="margin:0;margin-left:.375in;"><a href="/cloudray-blog/assets/wordpress/2016/04/ns3.png" rel="attachment wp-att-2061"><img loading="lazy" data-attachment-id="2061" data-permalink="/cloudray-blog/assets/wordpress/2016/04/ns3.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/04/ns3.png" data-orig-size="952,521" data-comments-opened="1" data-image-title="ns3" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2016/04/ns3.png" class="alignnone wp-image-2061 size-large" src="/cloudray-blog/assets/wordpress/2016/04/ns3.png" alt="ns3"   srcset="/cloudray-blog/assets/wordpress/2016/04/ns3.png 640w, /cloudray-blog/assets/wordpress/2016/04/ns3.png 150w, /cloudray-blog/assets/wordpress/2016/04/ns3.png 300w, /cloudray-blog/assets/wordpress/2016/04/ns3.png 768w, /cloudray-blog/assets/wordpress/2016/04/ns3.png 952w" sizes="(max-width: 640px) 100vw, 640px" /></a></p>
<p>Alternatively, you can configure  Diffie-Hellman (DH) key from shell:</p>
<pre>set ssl vserver &lt;VSERVERNAME&gt; -dh ENABLED -dhFile "/nsconfig/ssl/dhkey2048.key"</pre>
<ul>
<li>HTTP Strict Transport Security (HSTS) with long duration deployed Strict Transport Security</li>
</ul>
<p>STS or HSTS prevents a website for being accessed on another protocol than HTTPS. For more info: <a href="http://en.wikipedia.org/wiki/HTTP_Strict_Transport_Security">http://en.wikipedia.org/wiki/HTTP_Strict_Transport_Security</a></p>
<p><em>Create Rewrite Action:</em></p>
<p><a href="/cloudray-blog/assets/wordpress/2016/04/ns4.png" rel="attachment wp-att-2063"><img loading="lazy" data-attachment-id="2063" data-permalink="/cloudray-blog/assets/wordpress/2016/04/ns4.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/04/ns4.png" data-orig-size="763,608" data-comments-opened="1" data-image-title="ns4" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2016/04/ns4.png" class="alignnone wp-image-2063 size-large" src="/cloudray-blog/assets/wordpress/2016/04/ns4.png" alt="ns4"   srcset="/cloudray-blog/assets/wordpress/2016/04/ns4.png 640w, /cloudray-blog/assets/wordpress/2016/04/ns4.png 150w, /cloudray-blog/assets/wordpress/2016/04/ns4.png 300w, /cloudray-blog/assets/wordpress/2016/04/ns4.png 763w" sizes="(max-width: 640px) 100vw, 640px" /></a></p>
<p><em>Create Rewrite Policy:</em></p>
<p><a href="/cloudray-blog/assets/wordpress/2016/04/ns5.png" rel="attachment wp-att-2064"><img loading="lazy" data-attachment-id="2064" data-permalink="/cloudray-blog/assets/wordpress/2016/04/ns5.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/04/ns5.png" data-orig-size="720,67" data-comments-opened="1" data-image-title="ns5" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2016/04/ns5.png" class="alignnone wp-image-2064 size-large" src="/cloudray-blog/assets/wordpress/2016/04/ns5.png" alt="ns5"   srcset="/cloudray-blog/assets/wordpress/2016/04/ns5.png 640w, /cloudray-blog/assets/wordpress/2016/04/ns5.png 150w, /cloudray-blog/assets/wordpress/2016/04/ns5.png 300w, /cloudray-blog/assets/wordpress/2016/04/ns5.png 720w" sizes="(max-width: 640px) 100vw, 640px" /></a></p>
<p>Bind Rewrite Policy to NetScaler Gateway virtual server:</p>
<p><a href="/cloudray-blog/assets/wordpress/2016/04/ns6.png" rel="attachment wp-att-2065"><img loading="lazy" data-attachment-id="2065" data-permalink="/cloudray-blog/assets/wordpress/2016/04/ns6.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/04/ns6.png" data-orig-size="158,87" data-comments-opened="1" data-image-title="ns6" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2016/04/ns6.png" class="alignnone size-full wp-image-2065" src="/cloudray-blog/assets/wordpress/2016/04/ns6.png" alt="ns6" width="158" height="87" srcset="/cloudray-blog/assets/wordpress/2016/04/ns6.png 158w, /cloudray-blog/assets/wordpress/2016/04/ns6.png 150w" sizes="auto, (max-width: 158px) 100vw, 158px" /></a></p>
<ul>
<li>Unsupported cipher keys such as <em>AES-GCM\SHA2</em> have been removed from this VPX 11.0 64.34.nc build</li>
</ul>
<p><a href="/cloudray-blog/assets/wordpress/2016/04/ns7.png" rel="attachment wp-att-2066"><img loading="lazy" data-attachment-id="2066" data-permalink="/cloudray-blog/assets/wordpress/2016/04/ns7.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/04/ns7.png" data-orig-size="770,591" data-comments-opened="1" data-image-title="ns7" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2016/04/ns7.png" class="alignnone wp-image-2066 size-large" src="/cloudray-blog/assets/wordpress/2016/04/ns7.png" alt="ns7"   srcset="/cloudray-blog/assets/wordpress/2016/04/ns7.png 640w, /cloudray-blog/assets/wordpress/2016/04/ns7.png 150w, /cloudray-blog/assets/wordpress/2016/04/ns7.png 300w, /cloudray-blog/assets/wordpress/2016/04/ns7.png 768w, /cloudray-blog/assets/wordpress/2016/04/ns7.png 770w" sizes="(max-width: 640px) 100vw, 640px" /></a></p>
<ul>
<li><em>Rivest Cipher 4</em> (RC4) stream cipher has been removed from the cipher suites as it is no longer recommended and have multiple vulnerabilities found recently.</li>
</ul>
<p>In 2015, there were speculation that some state cryptologic agencies may possess the capability to break RC4 when used in the TLS protocol. IETF has published RFC 7465 to prohibit the use of RC4 in TLS; <a href="https://en.wikipedia.org/wiki/Mozilla">Mozilla</a> and <a href="https://en.wikipedia.org/wiki/Microsoft">Microsoft</a> have issued similar recommendations.</p>
<ul>
<li>Cipher Suites with lower bits such as 112 have been removed from the virtual server configuration.</li>
<li>The order of the Cipher Suites has been rearranged to ensure effectiveness and priorities of each cipher keys</li>
</ul>
<p><a href="/cloudray-blog/assets/wordpress/2016/04/ns81.png" rel="attachment wp-att-2071"><img loading="lazy" data-attachment-id="2071" data-permalink="/cloudray-blog/assets/wordpress/2016/04/ns81.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/04/ns81.png" data-orig-size="241,384" data-comments-opened="1" data-image-title="ns8" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2016/04/ns81.png" class="alignnone wp-image-2071 size-full" src="/cloudray-blog/assets/wordpress/2016/04/ns81.png" alt="ns8" width="241" height="384" srcset="/cloudray-blog/assets/wordpress/2016/04/ns81.png 241w, /cloudray-blog/assets/wordpress/2016/04/ns81.png 94w" sizes="auto, (max-width: 241px) 100vw, 241px" /></a></p>
<ul>
<li>Lastly ensure TLS1.1/1.0, SSL versions are disabled in your gateway virtual server</li>
</ul>
<p><a href="/cloudray-blog/assets/wordpress/2016/04/ns10.png" rel="attachment wp-att-2075"><img loading="lazy" data-attachment-id="2075" data-permalink="/cloudray-blog/assets/wordpress/2016/04/ns10.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/04/ns10.png" data-orig-size="687,102" data-comments-opened="1" data-image-title="ns10" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2016/04/ns10.png" class="alignnone wp-image-2075 size-large" src="/cloudray-blog/assets/wordpress/2016/04/ns10.png" alt="ns10"   srcset="/cloudray-blog/assets/wordpress/2016/04/ns10.png 640w, /cloudray-blog/assets/wordpress/2016/04/ns10.png 150w, /cloudray-blog/assets/wordpress/2016/04/ns10.png 300w, /cloudray-blog/assets/wordpress/2016/04/ns10.png 687w" sizes="(max-width: 640px) 100vw, 640px" /></a></p>
<p>Rescan (with clear cache) your netscaler gateway URL in qualys ssl labs and voila!</p>
<p><a href="/cloudray-blog/assets/wordpress/2016/04/ns9.png" rel="attachment wp-att-2073"><img loading="lazy" data-attachment-id="2073" data-permalink="/cloudray-blog/assets/wordpress/2016/04/ns9.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/04/ns9.png" data-orig-size="1053,506" data-comments-opened="1" data-image-title="ns9" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2016/04/ns9.png" class="alignnone wp-image-2073 size-large" src="/cloudray-blog/assets/wordpress/2016/04/ns9.png" alt="ns9"   srcset="/cloudray-blog/assets/wordpress/2016/04/ns9.png 640w, /cloudray-blog/assets/wordpress/2016/04/ns9.png 150w, /cloudray-blog/assets/wordpress/2016/04/ns9.png 300w, /cloudray-blog/assets/wordpress/2016/04/ns9.png 768w, /cloudray-blog/assets/wordpress/2016/04/ns9.png 1024w, /cloudray-blog/assets/wordpress/2016/04/ns9.png 1053w" sizes="(max-width: 640px) 100vw, 640px" /></a></p>
<p>Also, I would highlight the following folks who have already shared their tips through their blogs:</p>
<p><a href="https://www.citrix.com/blogs/2015/05/22/scoring-an-a-at-ssllabs-com-with-citrix-netscaler-the-sequel/">Scoring an A+ at SSLlabs.com with Citrix NetScaler (the sequel)</a></p>
<p><a href="http://www.citrixguru.com/2015/12/04/scoring-an-a-on-ssllabs-com-with-netscaler-11-vpx/">Scoring an A+ on SSLLABS.COM with NetScaler 11 VPX</a></p>
