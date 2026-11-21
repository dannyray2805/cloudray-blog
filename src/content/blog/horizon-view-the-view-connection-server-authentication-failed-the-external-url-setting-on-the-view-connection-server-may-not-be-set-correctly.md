---
title: "Horizon View: The View Connection Server authentication failed. The “External URL” setting on the View Connection Server may not be set correctly."
pubDate: 2013-07-10
description: "Scenario: During your POC on Horizon View you may come across a situation where in, your view connection server FQDN address fails to resolve the IP address when you access it from a client device outside of your lab network. Error The View Connection Server authentication failed"
category: "Desktop Virtualization"
tags: ["horizon view","Enterprise Virtualization","VMware View"]
draft: false
---

<h6><strong>Scenario</strong>:</h6>
<h6>During your POC on Horizon View you may come across a situation where in, your view connection server FQDN address fails to resolve the IP address when you access it from a client device outside of your lab network.</h6>
<h6><strong>Error</strong></h6>
<h6><em>The View Connection Server authentication failed. The server name &#8216; https:// VIEW.example.com : 443 &#8216; could not be resolved. The &#8220;External URL&#8221; setting on the View Connection Server may not be set correctly</em>.</h6>
<p><a href="/cloudray-blog/assets/wordpress/2013/07/view11.png"><img loading="lazy" class=" wp-image alignleft" id="i-1349" alt="Image" src="/cloudray-blog/assets/wordpress/2013/07/view11.png" width="390" height="209" srcset="/cloudray-blog/assets/wordpress/2013/07/view11.png 390w, /cloudray-blog/assets/wordpress/2013/07/view11.png 150w, /cloudray-blog/assets/wordpress/2013/07/view11.png 300w, /cloudray-blog/assets/wordpress/2013/07/view11.png 570w" sizes="auto, (max-width: 390px) 100vw, 390px" /></a></p>
<h6><strong>Cause</strong>:</h6>
<h6>This happens when your Lab setup and/or environment is isolated from your corporate LAN network. Your lab name resolution may work ONLY within your lab network (subnet). </h6>
<h6>OR, when your lab setup does not have WINS server (Name resolution) mechanism in-place.</h6>
<h6><strong>Solution</strong>:</h6>
<h6>As you can see in the error, it clearly states that the FQDN of the View Connection Server (https:// VIEW.example.com : 443) does not resolve its associated IP address. And kudos to view team, that the hint/clue to the this issue is also mentioned in the error. (The &#8220;External URL&#8221; setting on the view connection server may not be set correctly) &#8211;&gt; this means that you need to modify the External URL setting of your View Connection Server.</h6>
<h6><a href="/cloudray-blog/assets/wordpress/2013/07/view2.png"><img loading="lazy" class=" wp-image alignleft" id="i-1353" alt="Image" src="/cloudray-blog/assets/wordpress/2013/07/view2.png" width="390" height="312" srcset="/cloudray-blog/assets/wordpress/2013/07/view2.png 390w, /cloudray-blog/assets/wordpress/2013/07/view2.png 150w, /cloudray-blog/assets/wordpress/2013/07/view2.png 300w, /cloudray-blog/assets/wordpress/2013/07/view2.png 716w" sizes="auto, (max-width: 390px) 100vw, 390px" /></a></h6>
<h6>Below are the quick steps:</h6>
<ol>
<li><span style="color:#222222;font-family:'Open Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;font-size:14px;font-style:inherit;line-height:1.7;">Go to your Horizon View Administrator console (https:// VIEW.example.com )</span></li>
<li><span style="color:#222222;font-family:'Open Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;font-size:14px;font-style:inherit;line-height:1.7;">On the homepage, Expand View Configuration </span></li>
<li><span style="color:#222222;font-family:'Open Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;font-size:14px;font-style:inherit;line-height:1.7;">Click on Servers</span></li>
<li><span style="color:#222222;font-family:'Open Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;font-size:14px;font-style:inherit;line-height:1.7;">Highlight the Connection server on the right panel</span></li>
<li><span style="color:#222222;font-family:'Open Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;font-size:14px;font-style:inherit;line-height:1.7;">Click Edit..</span></li>
<li><span style="color:#222222;font-family:'Open Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;font-size:14px;font-style:inherit;line-height:1.7;">Under General tab</span></li>
<li><span style="color:#222222;font-family:'Open Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;font-size:14px;font-style:inherit;line-height:1.7;">Section: HTTP(S) Secure Tunnel &gt; </span><span style="color:#222222;font-family:'Open Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;font-size:14px;font-style:inherit;line-height:1.7;">External URL</span><span style="color:#222222;font-family:'Open Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;font-size:14px;font-style:inherit;line-height:1.7;">, replace the FQDN with the IP address </span><span style="color:#222222;font-family:'Open Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;font-size:14px;font-style:inherit;line-height:1.7;">of your View Connection Server.</span></li>
<li><span style="color:#222222;font-family:'Open Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;font-size:14px;font-style:inherit;line-height:1.7;">Section: Blast Secure Gateway &gt; Blast External URL, replace the FQDN with the IP address of your View Connection Server.</span></li>
<li><span style="color:#222222;font-family:'Open Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;font-size:14px;font-style:inherit;line-height:1.7;">Click OK.</span></li>
<li><span style="color:#222222;font-family:'Open Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;font-size:14px;font-style:inherit;line-height:1.7;">To verify, go to any client device outside of your Lab (view environment) network, and connect to your View environment using View Client and/or HTML Access (Blast). It should work!</span></li>
</ol>
