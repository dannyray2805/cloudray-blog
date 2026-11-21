---
title: "Sharing my experience with LoginVSI test run in my lab"
pubDate: 2012-11-12
description: "Login Virtual Session Indexer (Login VSI) | Version : Pro 3.6.1 | (Benchmarking VDI) FEATURES Designed for benchmarking Server Based Computing (SBC) and Desktop Virtualization (VDI) solutions such as XenDesktop, View, Hyper-V etc. Load-stress/scalability testing – Simulates an en"
category: "Desktop Virtualization"
tags: ["Benchmarking","LoginVSI","VDI","VMware View","XenApp","XenDesktop"]
draft: false
---

<p>Login Virtual Session Indexer (Login VSI) | Version : Pro 3.6.1 | (Benchmarking VDI)</p>
<h2><strong>FEATURES</strong></h2>
<p>Designed for benchmarking Server Based Computing (SBC) and Desktop Virtualization (VDI) solutions such as XenDesktop, View, Hyper-V etc.</p>
<div><strong>Load-stress/scalability testing</strong>  &#8211; Simulates an environment where  users work with the same applications as your average employee such as Word, Excel, Outlook and Internet Explorer.  Also, can add our own custom applications to the tests.<br />
<strong>Platform-Independent  &#8211; hypervisor</strong></p>
<ul>
<li>Compatible with vSphere, XenServer, Microsoft RDS/Terminal Server</li>
<li>Connects using  different protocols such as RDP, PCoIP, ICA etc.</li>
<li><a href="http://www.loginvsi.com/compatibility-list">Compatibility List</a></li>
</ul>
<p><strong>Change Impact Analysis  &#8211; Predictive tool</strong></p>
<ul>
<li>Example: test/predict performance with/without GAVD (GPU-accelerated virtual desktop)</li>
</ul>
<p><strong>Capacity planning/hardware sizing</strong> &#8211; Helps to decide the optimal hardware configuration (right sizing), to support the desired number of users and applications.</p>
</div>
<h2><strong>ARCHITECTURE</strong></h2>
<div><a href="/cloudray-blog/assets/wordpress/2012/11/lvsi11.jpg"><img loading="lazy" data-attachment-id="1230" data-permalink="/cloudray-blog/assets/wordpress/2012/11/lvsi11.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/11/lvsi11.jpg" data-orig-size="779,466" data-comments-opened="1" data-image-title="lvsi1" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/11/lvsi11.jpg" class="alignleft size-full wp-image-1230" alt="lvsi1" src="/cloudray-blog/assets/wordpress/2012/11/lvsi11.jpg" width="640" height="382" srcset="/cloudray-blog/assets/wordpress/2012/11/lvsi11.jpg 640w, /cloudray-blog/assets/wordpress/2012/11/lvsi11.jpg 150w, /cloudray-blog/assets/wordpress/2012/11/lvsi11.jpg 300w, /cloudray-blog/assets/wordpress/2012/11/lvsi11.jpg 768w, /cloudray-blog/assets/wordpress/2012/11/lvsi11.jpg 779w" sizes="auto, (max-width: 640px) 100vw, 640px" /></a></div>
<div></div>
<div></div>
<div>
<p>The high-level architecture of Login VSI consists of four major components:</p>
<p>1. Active Directory: An Active Directory domain controller is required for user accounts and standard policies for accessing the virtual desktop.</p>
<p>2. VSI Share: The VSI file share is a central repository for the benchmarking tools configurations and logging.</p>
<p>3. VSI Launcher: The VSI launcher operates in a master and slave relationship to initiate simultaneous XenDesktop sessions. Multiple launchers are required to increase the number of virtual desktop connections per test.</p>
<p>4. Target Machine: The target machine is defined as the XenDesktop virtual desktops where the default user workload scripts are installed.</p>
<p>5. Analyzer: The analyzer converts the response time measurements taken by Login VSI into clear graphs and automatically calculates the VSImax.</p>
</div>
<h2><strong>KEY COMPONENTS</strong></h2>
<div><strong>Active Directory</strong></div>
<div><strong>VSI Share</strong></div>
<div>
<ul>
<li>Share created on remote or local storage.</li>
<li>Full permission to launcher user</li>
</ul>
</div>
<div><strong>VSI Launcher</strong></div>
<div>
<ul>
<li>Launcher software</li>
<li>Client software – MS TS or Citrix ICA or View WSWC client</li>
</ul>
</div>
<div><strong>Target Machine Setup</strong> (preparing/modifying/tweaking master image for a seamless, uninterrupted VSI script run)</div>
<div><strong>Analyzer</strong></div>
<div><strong>Add-ons</strong></div>
<div>
<ul>
<li>Citrix Web Interface Connector</li>
<li>Citrix XML ICA Connector</li>
<li>Virtualized Microsoft Outlook</li>
</ul>
<h2><strong>Login VSI Launcher environment</strong></h2>
<p>Since Login VSI Launchers receive their configuration from the VSI Share, Citrix Provisioning Services can be configured to rapidly provision multiple VSI Launchers. When preparing the golden VSI Launcher image, ensure that the following configurations are in place:</p>
<div><strong>Citrix Receiver – Flash prompt</strong></div>
<div>–Disable this prompt by configuring Flash redirection through citrix policy in AD</div>
<div></div>
<div><a href="/cloudray-blog/assets/wordpress/2012/12/vsi131.jpg"><img loading="lazy" data-attachment-id="1224" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vsi131.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vsi131.jpg" data-orig-size="730,547" data-comments-opened="1" data-image-title="vsi13" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vsi131.jpg" class="alignleft size-full wp-image-1224" alt="vsi13" src="/cloudray-blog/assets/wordpress/2012/12/vsi131.jpg" width="640" height="479" srcset="/cloudray-blog/assets/wordpress/2012/12/vsi131.jpg 640w, /cloudray-blog/assets/wordpress/2012/12/vsi131.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vsi131.jpg 300w, /cloudray-blog/assets/wordpress/2012/12/vsi131.jpg 730w" sizes="auto, (max-width: 640px) 100vw, 640px" /></a></div>
<div><strong>Printer Policy</strong></div>
<div>–Either disable local printer map OR remove all local printers</div>
<div><strong>Active Desktop Ratio</strong></div>
<div>–Ideal is 40-45 sessions per launcher</div>
<div>–Consequence of over-commit is Citrix Receiver hangs due to insufficient resources/bandwidth.</div>
<div></div>
<div>More Information:</div>
<div>Printer Policy: A XenDesktop policy should be created to not map the locally connected printer, or all local printers have to be removed from the launcher.</div>
<div>Active Desktop Ratio: It is possible to overload the launcher system if it is running too many active sessions. The session capacity is dependent on the launcher system configuration. Citrix has successfully executed testing with a range of 20-40 sessions on a single launcher. To accurately gauge the ideal ratio of active sessions suitable for an individual launcher, it is best to actively monitor the launchers to ensure that they functioning properly and are not overloaded.</div>
<div>
<h2><strong>LoginVSI workload Environment </strong>(Target machine/Virtual Desktop)</h2>
<div><strong>Disable Pop Ups using AD/citrix policy or sometimes from the registry(master image)</strong></div>
<div><strong>First-time application prompts during startup such as,</strong></div>
<div>–“Welcome to your Citrix XenDesktop” screen</div>
<div>–Microsoft OneNote</div>
<div>–Adobe Product Improvement Program</div>
<div>–Adobe Reader EULA</div>
<div>–Welcome to Microsoft Office 2010</div>
<div><strong>Ensure BullZip is the default printer</strong></div>
<div></div>
<h2><strong>Type of VSI Workloads</strong></h2>
<div><a href="/cloudray-blog/assets/wordpress/2012/11/lvsi3.jpg"><img loading="lazy" width="580" height="367" id="i-58" alt="Image" src="/cloudray-blog/assets/wordpress/2012/11/lvsi3.jpg" srcset="/cloudray-blog/assets/wordpress/2012/11/lvsi3.jpg 580w, /cloudray-blog/assets/wordpress/2012/11/lvsi3.jpg 1160w, /cloudray-blog/assets/wordpress/2012/11/lvsi3.jpg 150w, /cloudray-blog/assets/wordpress/2012/11/lvsi3.jpg 300w, /cloudray-blog/assets/wordpress/2012/11/lvsi3.jpg 768w, /cloudray-blog/assets/wordpress/2012/11/lvsi3.jpg 1024w" sizes="auto, (max-width: 580px) 100vw, 580px" /></a></div>
<div></div>
<h3><strong>Graphical overview – Medium VSI workload</strong></h3>
<div><a href="/cloudray-blog/assets/wordpress/2012/11/lvsi4.jpg"><img loading="lazy" width="580" height="468" id="i-59" alt="Image" src="/cloudray-blog/assets/wordpress/2012/11/lvsi4.jpg" srcset="/cloudray-blog/assets/wordpress/2012/11/lvsi4.jpg 580w, /cloudray-blog/assets/wordpress/2012/11/lvsi4.jpg 150w, /cloudray-blog/assets/wordpress/2012/11/lvsi4.jpg 300w, /cloudray-blog/assets/wordpress/2012/11/lvsi4.jpg 768w, /cloudray-blog/assets/wordpress/2012/11/lvsi4.jpg 1024w, /cloudray-blog/assets/wordpress/2012/11/lvsi4.jpg 1138w" sizes="auto, (max-width: 580px) 100vw, 580px" /></a></div>
<div></div>
<div><a href="/cloudray-blog/assets/wordpress/2012/11/lvsi5.jpg"><img loading="lazy" width="580" height="370" id="i-60" alt="Image" src="/cloudray-blog/assets/wordpress/2012/11/lvsi5.jpg" srcset="/cloudray-blog/assets/wordpress/2012/11/lvsi5.jpg 580w, /cloudray-blog/assets/wordpress/2012/11/lvsi5.jpg 1160w, /cloudray-blog/assets/wordpress/2012/11/lvsi5.jpg 150w, /cloudray-blog/assets/wordpress/2012/11/lvsi5.jpg 300w, /cloudray-blog/assets/wordpress/2012/11/lvsi5.jpg 768w, /cloudray-blog/assets/wordpress/2012/11/lvsi5.jpg 1024w" sizes="auto, (max-width: 580px) 100vw, 580px" /></a></div>
<div></div>
<h2><strong>VIEW benchmarking Config/commands</strong></h2>
<div>
<p>Environment Tested:  1 ESXi 5.1 hosting 13 view virtual desktops</p>
<p>Launcher Settings</p>
<p>Auto start launcher = ON</p>
<p>Launch type = Sequential (parallel can also be used)</p>
<p>Auto logoff = ON</p>
<p>Auto logoff timeout = 120 seconds</p>
<p>Connection type = Custom Commandline with CSV = <a href="///\\loginvsixpr01\VSIShare\launch.cmd">\\</a><a href="///\\loginvsixpr01\VSIShare\CTXConnect\CTXConnector.exe">&lt;&lt;loginvsishare path&gt;&gt;</a>\launch.cmd %CSV_pool%</p>
<p>Where,</p>
<p>launch.cmd = &#8220;C:\Program Files\VMware\VMware View\Client\bin\wswc.exe&#8221; -serverURL &lt;view connection server FQDN&gt; -domainName &lt;name of the domain&gt; -desktopProtocol PCoIP /novmwareaddins -Standalone -logInAsCurrentUser False –username  –password ******* -desktopLayout windowsmall -desktopname %1</p>
<p>%CSV_pool% = <a href="///\\loginvsixpr01\VSIShare\user.csv">\\</a><a href="///\\loginvsixpr01\VSIShare\CTXConnect\CTXConnector.exe">&lt;&lt;loginvsishare path&gt;&gt;</a>\user.csv , contains the display name (as it appears in View Administrator) of view desktops</p>
<p>Simulated LoginVSI username =</p>
<p>Interval Settings</p>
<p>Sessions = 13 (i.e. 13 view virtual desktops have been benchmarked)</p>
<p>Start number = 1</p>
<p>Interval = 30 seconds</p>
<h2><strong>XenApp benchmarking Config/commands</strong></h2>
<div>Launcher Settings</div>
<p>Auto start launcher = ON</p>
<p>Launch type = Sequential (parallel can also be used)</p>
<p>Auto logoff = ON</p>
<p>Auto logoff timeout = 120 seconds</p>
<p>Connection type = Custom Commandline with CSV = <a href="///\\loginvsixpr01\VSIShare\launch.cmd">\\</a><a href="///\\loginvsixpr01\VSIShare\CTXConnect\CTXConnector.exe">&lt;&lt;loginvsishare path&gt;&gt;</a>\launch.cmd %CSV_User%</p>
<p>Where,</p>
<p>launch.cmd = &#8220;\\loginvsixpr01\VSIShare\ICAConnect\ICAConnect.exe&#8221; /server &lt;XenApp server name&gt; /user %CSV_User% /password &lt;password&gt; /domain &lt;domain name&gt;</p>
<p>%CSV_User% = <a href="///\\loginvsixpr01\VSIShare\user.csv">\\</a><a href="///\\loginvsixpr01\VSIShare\CTXConnect\CTXConnector.exe">&lt;&lt;loginvsishare path&gt;&gt;</a>\user.csv , contains the list of users (User1,User2,..UserN)</p>
<div>•Interval Settings</div>
<p>Sessions = 13 (i.e. 13 XenApp  user  sessions)</p>
<p>Start number = 1</p>
<p>Interval = 30 seconds</p>
<p>Note: Either you can truncate the command line into a batch/cmd file  OR just copy-paste the entire command  into the  connection type field in the Launcher Management Console (GUI). Sometimes script errors due to the length of the  command line.</p>
<h2><strong>XenDesktop benchmarking Config/commands</strong></h2>
<div>•Launcher Settings</div>
<p>Auto start launcher = ON</p>
<p>Launch type = Sequential (parallel can also be used)</p>
<p>Auto logoff = ON</p>
<p>Auto logoff timeout = 120 seconds</p>
<p>Connection type = Custom Commandline with CSV</p>
<p>&#8220;<a href="///\\loginvsixpr01\VSIShare\CTXConnect\CTXConnector.exe">\\</a><a href="///\\loginvsixpr01\VSIShare\CTXConnect\CTXConnector.exe">&lt;&lt;loginvsishare path&gt;&gt;\CTXConnect\CTXConnector.exe</a>&#8221; -s   “&lt;web interface URL&gt;  -u &#8220;%CSV_User%&#8221; -p &#8220;%CSV_Password%&#8221; -d “&lt;domain name&gt;&#8221; -r “%CSV_Resource%” -t1 5 -t2 5 –debug</p>
<p>Where,</p>
<p>%CSV_User% =  contains the list of usernames(User1,User2,..UserN)</p>
<p>%CSV_Password% = contains the passwords for users (User1,User2…)</p>
<p>%CSV_Resource% = contains the display name as it appears in the XenDesktop web interface page.</p>
<div>•</div>
<p>The CSV file format should be like below: (Multiple Desktop with multiple users)</p>
<p>Resource,User,Password</p>
<p>My XenDesktop (1),User1,Password1</p>
<p>My XenDesktop (2),User2,Password2</p>
<p>My XenDesktop (3),User3,Password3</p>
<p>My XenDesktop (4),User4,Password4</p>
<p>So on…</p>
<div>•Interval Settings</div>
<p>Sessions = 13 (i.e. 13 XenApp  user  sessions)</p>
<p>Start number = 1</p>
<p>Interval = 30 seconds</p>
<p>Note: Either you can truncate the command line into a batch/cmd file  OR just copy-paste the entire command  into the  connection type field in the Launcher Management Console (GUI). Sometimes script errors due to the length of the  command line.</p>
<h2></h2>
</div>
</div>
</div>
