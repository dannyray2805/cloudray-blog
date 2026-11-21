---
title: "Quick VDI Value-Add – Customer Concerns and Tackling Cost"
pubDate: 2014-07-09
description: "Identify and Analyze VDI Components (Layers) IS EQUAL TO Quick VDI Cost Analysis ( Datacenter related cost have been kept outside the scope of this blog) I have been listening to many customers mainly from small shops and realised that the primary factor that bothers them is the "
category: "Application Virtualization"
tags: ["VDI","Desktop Virtualization"]
draft: false
---

<address><strong>Identify and Analyze VDI Components (Layers) IS EQUAL TO Quick VDI Cost Analysis ( Datacenter related cost have been kept outside the scope of this blog)</strong></address>
<address>I have been listening to many customers mainly from small shops and realised that the primary factor that bothers them is the Huge COST that is involved in Implementing VDI. I then thought of putting down my experiences and my take on how do we approach VDI and enable smaller organisation to implement a successful VDI. So this is my point of view and it is completely understandable you may or may not agree to this 🙂 and may not be not at all applicable (or relevant) to many customer environment.</address>
<address> </address>
<address>With the advent of the End user client computing and cloud computing, VDI Total Cost of Ownership (TCO) has come down over the years in a gradual pace, but yet not that significant. Several organisations especially Small and Medium Businesses (SMBs) or smaller, get into a brainstorming scenario as to how to overcome the cost and successfully deploy VDI in their environment. Apart from MS Licensing cost, this is one of the reasons due to which Desktop Virtualisation adoption has not been as rapid as Server Virtualisation. But several OEMs (server hardware and endpoint), VDI vendors have been working together since last few years to bring the VDI cost down but had not been successful. </address>
<address> </address>
<address>Following are the points covered in terms of Reducing TCO, Identify the Components and Scope to explore unconventional approach to implement VDI:</address>
<address>++ Key Areas Of Concerns And Requirements</address>
<address>++ VDI Components And Total Cost</address>
<address>++ VDI Models</address>
<address>++ Datacenter Hardware</address>
<address>++ Open-Source Software (OS, Browser)</address>
<address>++ Endpoint Hardware</address>
<address>++ Microsoft Licensing Gotchas (This topic is vast so requires separate blog, also there are plethora of documents from Microsoft, Brian Madden, PQR (<a class="ProfileHeaderCard-screennameLink u-linkComplex js-nav" href="https://twitter.com/rspruijt" target="_blank">@<span class="u-linkComplex-target">rspruijt</span></a>) and several other independent authors)</address>
<address>  </address>
<address><strong>Key Areas Of Concerns And Requirements: </strong></address>
<address>Recently I was interacting with few customers and found the following are the Key Areas or Requirements or concerns:</address>
<address>1) No purchase of desktop PCs/hardware<br />
2) Security and Control of Data and Usage, results Productivity<br />
3) Lower Total Cost of Ownership (TCO)<br />
4) Avoid purchase of newer endpoints such as thin-client, XP refresh cycle<br />
5) Leveraging existing PCs (XP) as thin-clients by installing Free OS (Linux) with tight security policies in-place</address>
<address>6) Adopt RDS (Server OS/Sessions-based) to achieve scalability and lower cost as compared to VDI (Desktop OS/VM-based)</address>
<address> </address>
<address><strong>VDI Components And Total Cost: </strong></address>
<address>For organisations who are extremely keen on Cost, Control and Security, one of the approach is to identify the VDI layers and perform a costing of each of the components. Below are the two points to consider to perform a quick cost analysis:<br />
<strong>One-time Cost:</strong></address>
<address style="padding-left:30px;"><span style="text-decoration:underline;">Software Cost</span><br />
&gt; Product Software Suite Cost (CCU-Perpetual License)<br />
&gt; Microsoft Licensing &#8211; VDA, RDS CAL or SA Cost</address>
<address style="padding-left:30px;">&gt; Microsoft Licensing SQL Database Cost</address>
<address style="padding-left:30px;">&gt; Microsoft Licensing Desktop or Server OS Cost<br />
&gt; MS Office or similar application license (per access device)</address>
<address style="padding-left:30px;">&gt;Endpoint Management &amp; Monitoring Solution Cost (E.g. Mcafee ePO or similar sometimes this is included with the VDI Product Suite/bundle)<br />
<span style="text-decoration:underline;">Hardware Cost</span><br />
&gt; Endpoint Cost &#8211; Thin/Zero-Client</address>
<address><strong>Recurring Cost (Yearly or Every 3-4 years depending on your Product Life Cycle):</strong></address>
<address style="padding-left:30px;">&gt; Maintenance &amp; Support &#8211; Endpoint<br />
&gt; Maintenance &amp; Support &#8211; VDI software<br />
&gt; MS RDS/VDA CAL (per user or device per year)</address>
<address><b>Note</b>: This report DOES NOT include Infrastructure Hardware/Datacenter Cost [Server/Storage/Network(switches/routers/bandwidth)]</address>
<address> </address>
<address><strong>VDI Models: </strong></address>
<address>Depending on your environment, use-case(s) below are the various VDI models available with the primary VDI vendors. Choosing the model will make an impact on your TCO in terms of MS Licensing, SLA and your roadmap in the End-User Computing:</address>
<address>1) Citrix Flexcast &#8211; Hosted Shared, Hosted VDI (Random/Static), Remote PC, Streamed VHD<br />
2) Microsoft RD Virtualisation Host (RDVH aka Desktop Virtualisation), RD Session Host (RDSH aka App &amp; Session Virtualisation)</address>
<address>3) VMware Horizon Linked Clones or RDSH</address>
<address> </address>
<address><strong>Datacenter Hardware: </strong></address>
<address>Few factors which can have significant  impact on reducing the Total VDI Cost from hardware perspective:</address>
<address>1) Leveraging Existing PCs (XP machines) instead of buying Thin/Zero Clients with monitors.<br />
2) Leveraging Existing Virtual Infrastructure (vSphere, XenServer or Hyper-V) to host the VDI servers. Shared Virtual Infrastructure (with separate VDI Cluster), Shared database (with separate VDI database instance), Adding the VDI environment to the Existing monitoring and/or management solution.</address>
<address>3) Leveraging Existing Storage (DAS/NAS/SAN)<br />
4) Leveraging Existing Network (Switches, VLANs and any other network related components depending on your environment)</address>
<address style="padding-left:30px;"> </address>
<address><strong>Open-source Software &#8211; OS and Web-browser):</strong></address>
<address>When you think of implementing VDI in your environment keeping your tight budget in mind, you may need to dig within all of the VDI layers and identify potential items where you can reduce cost without compromising Security. The first thing that comes to mind is where can I leverage open-source software and existing hardware. Also, the way you decide will reflect your SLA to the customers. So basically setting expectations to the customer in terms of High-availability, Scalability, Performance. Having said that, following are the few indicators that can be considered to save you cost:</address>
<address>1)  Free Linux OS on Endpoints such as Ubuntu, Chrome OS, CentOS etc.</address>
<address>2) Free Web-browser such as Chrome, Firefox compatible with Linux OS as well as Vendor Native Clients (Citrix Receiver, RDP, View Client)</address>
<address><strong>Note</strong>: If Endpoint runs on FREE Linux OS (e.g. Cr OS Linux (<a href="http://getchrome.eu/">link</a>), Ubuntu, CentOS desktop version), you may need to test/validate if the native client to access VDI is compatible/supported and/or simple works. Good part is most of these VDI vendors have solutions that support  HTML5, so testing/validation of web browsers (Chrome/Firefox etc.) needs to be done on Linux OS.</address>
<address> </address>
<address><strong><strong>Endpoint Hardware OR </strong></strong><strong><em>Access Device &#8211; Thin/Zero-Client:</em></strong></address>
<address>1) Windows Thin PC (WinTPC) &#8211; By using WinTPC on your existing XP machines, you can save cost if the machines are covered under an &#8216;active&#8217; Software Assurance(SA).  If you do NOT have active SA on existing PCs, you need to buy either Windows <a href="http://download.microsoft.com/download/7/2/4/724F9D8D-1330-4F44-B47D-0CB38DE7DB85/Microsoft%20VDI%20Suites%20and%20Windows%20VDA%20FAQ%20v3%201.pdf">VDA</a> OR Windows <a href="http://www.microsoft.com/en-us/server-cloud/products/windows-intune/default.aspx">Intune</a> subscription which is additional Cost (100 USD per device/per year)</address>
<address>2) Reload &#8216;striped-down version&#8217; of a Free Linux OS on your existing machine. Test/validate your VDI solution with a POC.</address>
<address> </address>
<address><strong>Microsoft VDI Licensing</strong> is one of the area where customers usually get confused due to its bewildering legal and licensing gotchas which needs hours of study through various MS documents to understand and identify the licenses that you require based on your environment and S&amp;S EULA (Support and Subscription End User License Agreement). The scenario becomes a &#8216;bit&#8217; relaxed if your existing PCs are having active Software Assurance (SA). In that case, your existing PCs (unused) can be configured as WinTPC (Windows ThinPC) can be at NO COST  thus saving cost on buying new Endpoints.</address>
<address> </address>
<address>Having said that, on an entirely different roadmap, customers are also exploring various other VDI Vendors who provide Linux Sessions, Apps and Desktops. Since Linux is freely available (open source) it does reduce COST drastically, minus MS OS &amp; Server Licenses. But these solutions does lack maturity and no solid roadmap, marketing and in some case support (usually ones which are open source). Per my opinion, they can make a mark if they tie-up with big giants in this space &#8211; MS, Citrix or VMWare.</address>
<address> </address>
<address>Will continue to share more of my thoughts and experiences in the coming weeks&#8230;..</address>
<address> </address>
