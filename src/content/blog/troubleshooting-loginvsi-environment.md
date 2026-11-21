---
title: "Troubleshooting LoginVSI environment"
pubDate: 2012-12-03
description: "This article is about the various obstacles you may come across while benchmarking with LoginVSI. The problems are more with the environment and NOT with the tool. The tool works just great if the environment is set right. I thought why not share my experience and put down all th"
category: "Benchmarking"
tags: ["LoginVSI","troubleshooting","Enterprise Virtualization"]
draft: false
---

<address style="text-align:justify;">This article is about the various obstacles you may come across while benchmarking with LoginVSI. The problems are more with the environment and NOT with the tool. The tool works just great if the environment is set right. I thought why not share my experience and put down all the issues and their workaround. Please feel free to go to http://www.loginvsi.com/forum OR http://www.loginvsi.com/forum/support  to seek answers. The loginVSI team is very helpful. You may experience a delay in response sometimes but will never be ignored!</address>
<address style="text-align:justify;"> </address>
<address>Contents</address>
<ul>
<li>
<address>Script terminated[Appfocus[UserRead] does not exist waited for:120sec.]</address>
</li>
<li>
<address>Microsoft Outlook first time wizard prompt</address>
</li>
<li>
<address>Microsoft Word first time wizard prompt</address>
</li>
<li>
<address>Multiple XenDesktop or XenApp web interfaces opens without opening the viewer console windows</address>
</li>
<li>
<address>VSI share value not found in registry</address>
</li>
<li>
<address>Adobe pop ups – EULA and/or feedback window prompts</address>
</li>
<li>
<address>There are no results or log files are invalid</address>
</li>
<li>
<address>VSI Management Console – unhandled exception has occurred in your application</address>
</li>
<li>
<address>Bullzip PDF printer – do you want to overwrite it?</address>
</li>
<li>
<address>Citrix Receiver – do you want to optimize content designed for Flash</address>
</li>
</ul>
<address style="text-align:justify;"> </address>
<h3 style="text-align:justify;"><strong>Script terminated[Appfocus[UserRead] does not exist waited for:120sec.]</strong></h3>
<address style="text-align:justify;">Script has stopped. User will not logoff</address>
<address style="text-align:justify;">Script terminated[Appfocus;[UserRead] does exist but cannot be activated after: 10 retries]Terminate</address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;"> <a href="/cloudray-blog/assets/wordpress/2012/12/vsi11.jpg" rel="attachment wp-att-242"><img loading="lazy" data-attachment-id="242" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vsi11.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vsi11.jpg" data-orig-size="1029,758" data-comments-opened="1" data-image-title="vsi1" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vsi11.jpg" class="aligncenter size-full wp-image-242" alt="vsi1" src="/cloudray-blog/assets/wordpress/2012/12/vsi11.jpg" width="640" height="471" srcset="/cloudray-blog/assets/wordpress/2012/12/vsi11.jpg 640w, /cloudray-blog/assets/wordpress/2012/12/vsi11.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vsi11.jpg 300w, /cloudray-blog/assets/wordpress/2012/12/vsi11.jpg 768w, /cloudray-blog/assets/wordpress/2012/12/vsi11.jpg 1024w, /cloudray-blog/assets/wordpress/2012/12/vsi11.jpg 1029w" sizes="auto, (max-width: 640px) 100vw, 640px" /></a></address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;"><b>Workaround </b>as per the reference from forum: <a href="http://www.loginvsi.com/en/forum/support/163-script-terminatedappfocususerread-don-t-exist">http://www.loginvsi.com/en/forum/support/163-script-terminatedappfocususerread-don-t-exist</a></address>
<address style="text-align:justify;">This means VSI attempted to start Word but Word wasn&#8217;t active after the timeout, 120 seconds in this case. If this happens near the end of the test this is likely an indication that your server is at or near it&#8217;s max.</address>
<address style="text-align:justify;"><a href="/cloudray-blog/assets/wordpress/2012/12/vsi15.png"><img loading="lazy" data-attachment-id="458" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vsi15.png" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vsi15.png" data-orig-size="608,279" data-comments-opened="1" data-image-title="vsi15" data-image-description="&lt;p&gt;In the express edition of loginVSI these values cannot be changed, but when you have PRO license then these values are enabled for you to customize&lt;/p&gt;
" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vsi15.png" class="alignleft size-medium wp-image-458" alt="vsi15" src="/cloudray-blog/assets/wordpress/2012/12/vsi15.png" width="300" height="137" srcset="/cloudray-blog/assets/wordpress/2012/12/vsi15.png 300w, /cloudray-blog/assets/wordpress/2012/12/vsi15.png 600w, /cloudray-blog/assets/wordpress/2012/12/vsi15.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a></address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;">You can try increasing the WinWait Timeout. You can increase the WinWait Timeout by going to Workload Configuration in the management console. There&#8217;s a setting called WinWait Timeout. Clear the default checkbox and increase the timeout. In the attached example I&#8217;ve increased the timeout to 300 seconds (5 minutes).</address>
<address style="text-align:justify;"> </address>
<h3 style="text-align:justify;"><strong>Microsoft Outlook first time wizard prompt</strong></h3>
<address style="text-align:justify;">Solution to prevent this wizard to pop up when opening Office products for first time:</address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;">Import the ADM templates from OCT available in MS webite: <a href="http://www.microsoft.com/en-us/download/details.aspx?id=18968">http://www.microsoft.com/en-us/download/details.aspx?id=18968</a></address>
<address style="text-align:justify;">Open Group Policy Management Editor:</address>
<address style="text-align:justify;">Policy Name = &lt;OUName&gt;-&lt;OUName &gt; Right-click &gt; Edit..</address>
<address style="text-align:justify;">Policy path = User Configuration &gt; Policies &gt; Administrative  Templates &gt; Classic Administrative Templates(ADM) &gt; Microsoft Office 2010 &gt; Privacy &gt; Trust Center &gt; Disable Opt-in Wizard on first run </address>
<address style="text-align:justify;">Value = Enabled </address>
<p><a style="color:#ff4b33;line-height:18px;font-style:italic;text-align:justify;" href="/cloudray-blog/assets/wordpress/2012/12/vsi2.jpg" rel="attachment wp-att-243"><img loading="lazy" data-attachment-id="243" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vsi2.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vsi2.jpg" data-orig-size="686,482" data-comments-opened="1" data-image-title="vsi2" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vsi2.jpg" class="aligncenter size-full wp-image-243" alt="vsi2" src="/cloudray-blog/assets/wordpress/2012/12/vsi2.jpg" width="640" height="449" srcset="/cloudray-blog/assets/wordpress/2012/12/vsi2.jpg 640w, /cloudray-blog/assets/wordpress/2012/12/vsi2.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vsi2.jpg 300w, /cloudray-blog/assets/wordpress/2012/12/vsi2.jpg 686w" sizes="auto, (max-width: 640px) 100vw, 640px" /></a></p>
<h3><strong><span style="text-align:justify;">Microsoft Word first time wizard prompt</span></strong></h3>
<address style="text-align:justify;">Solution to prevent this wizard to pop up when opening Office products for first time:</address>
<address style="text-align:justify;">Pre-requisite:</address>
<address style="text-align:justify;">Import the ADM templates from OCT available in MS webite: <a href="http://www.microsoft.com/en-us/download/details.aspx?id=18968">http://www.microsoft.com/en-us/download/details.aspx?id=18968</a></address>
<address style="text-align:justify;">Open Group Policy Management Editor:</address>
<address style="text-align:justify;">Policy Name =  Right-click the policy in question &gt; Edit..</address>
<address style="text-align:justify;">Policy path = User Configuration &gt; Policies &gt; Administrative  Templates &gt; Classic Administrative Templates(ADM) &gt; Microsoft Office 2010 &gt; Privacy &gt; Trust Center &gt; Disable Opt-in Wizard on first run </address>
<address style="text-align:justify;">Value = Enabled</address>
<address style="text-align:justify;"> <a href="/cloudray-blog/assets/wordpress/2012/12/vsi3.jpg" rel="attachment wp-att-244"><img loading="lazy" data-attachment-id="244" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vsi3.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vsi3.jpg" data-orig-size="959,604" data-comments-opened="1" data-image-title="vsi3" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vsi3.jpg" class="aligncenter size-full wp-image-244" alt="vsi3" src="/cloudray-blog/assets/wordpress/2012/12/vsi3.jpg" width="640" height="403" srcset="/cloudray-blog/assets/wordpress/2012/12/vsi3.jpg 640w, /cloudray-blog/assets/wordpress/2012/12/vsi3.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vsi3.jpg 300w, /cloudray-blog/assets/wordpress/2012/12/vsi3.jpg 768w, /cloudray-blog/assets/wordpress/2012/12/vsi3.jpg 959w" sizes="auto, (max-width: 640px) 100vw, 640px" /></a></address>
<address style="text-align:justify;"> </address>
<h3 style="text-align:justify;"><strong>Multiple XenDesktop or XenApp web interfaces opens without opening the viewer console windows.</strong></h3>
<address style="text-align:justify;"><a href="/cloudray-blog/assets/wordpress/2012/12/vsi4.jpg" rel="attachment wp-att-245"><img loading="lazy" data-attachment-id="245" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vsi4.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vsi4.jpg" data-orig-size="1114,778" data-comments-opened="1" data-image-title="vsi4" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vsi4.jpg" class="aligncenter size-full wp-image-245" alt="vsi4" src="/cloudray-blog/assets/wordpress/2012/12/vsi4.jpg" width="640" height="446" srcset="/cloudray-blog/assets/wordpress/2012/12/vsi4.jpg 640w, /cloudray-blog/assets/wordpress/2012/12/vsi4.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vsi4.jpg 300w, /cloudray-blog/assets/wordpress/2012/12/vsi4.jpg 768w, /cloudray-blog/assets/wordpress/2012/12/vsi4.jpg 1024w, /cloudray-blog/assets/wordpress/2012/12/vsi4.jpg 1114w" sizes="auto, (max-width: 640px) 100vw, 640px" /></a></address>
<address style="text-align:justify;">This can be cause due to multiple reasons:</address>
<address>
<ul style="text-align:justify;">
<li>Receiver hangs due to insufficient resources in the LoginVSI launcher VM.</li>
<li>If total no. of sessions is more than the permissible (recommended) limit of 40-45 sessions per launcher.</li>
<li>It can also occur if the T1 and T2 values are not set appropriately. Recommended value to T1 should be half of T2 e.g. if T1=5, then T2=10. But the values can always be adjusted based on your environment, factors such as total no. of user sessions under test, total no. of launchers used for running the entire test.</li>
</ul>
</address>
<h3 style="text-align:justify;"><strong>Adobe pop ups – EULA and/or feedback window prompts</strong></h3>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;">LoginVSI target setup contains adobe reader pre-configured. It uses a custom installation. A MFT file that prevent all these issues. However, if the target setup is executed on a system that already has Adobe Reader installed, the installation will not continue, leaving the original installation.</address>
<address style="text-align:justify;"> <a href="/cloudray-blog/assets/wordpress/2012/12/vsi5.jpg" rel="attachment wp-att-246"><img loading="lazy" data-attachment-id="246" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vsi5.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vsi5.jpg" data-orig-size="1024,703" data-comments-opened="1" data-image-title="vsi5" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vsi5.jpg" class="aligncenter size-full wp-image-246" alt="vsi5" src="/cloudray-blog/assets/wordpress/2012/12/vsi5.jpg" width="640" height="439" srcset="/cloudray-blog/assets/wordpress/2012/12/vsi5.jpg 640w, /cloudray-blog/assets/wordpress/2012/12/vsi5.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vsi5.jpg 300w, /cloudray-blog/assets/wordpress/2012/12/vsi5.jpg 768w, /cloudray-blog/assets/wordpress/2012/12/vsi5.jpg 1024w" sizes="auto, (max-width: 640px) 100vw, 640px" /></a></address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;">The VSI target setup installs Adobe reading using the following command line. Please note that the MST file has been copied to the temp folder before starting this command line.</address>
<address style="text-align:justify;">“Target Setup\Lib\lib Apps\Adobe\Reader.exe&#8221; /sPB /rs /MSI TRANSFORMS=%TEMP%\Reader.mst</address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;">This will make sure Adobe Reader does not ask for updates, EULA screens etc. Just executing the executable in the Adobe executable in the target setup package does nothing different than a normal Adobe setup.</address>
<address style="text-align:justify;">Also make sure the existing Adobe installation is removed using the Add/Remove programs section of the control panel. Otherwise the installer might skip certain steps as it detects Adobe is already partially installed.</address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;"> <a href="/cloudray-blog/assets/wordpress/2012/12/vsi6.jpg" rel="attachment wp-att-247"><img loading="lazy" data-attachment-id="247" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vsi6.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vsi6.jpg" data-orig-size="640,439" data-comments-opened="1" data-image-title="vsi6" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vsi6.jpg" class="aligncenter size-full wp-image-247" alt="vsi6" src="/cloudray-blog/assets/wordpress/2012/12/vsi6.jpg" width="640" height="439" srcset="/cloudray-blog/assets/wordpress/2012/12/vsi6.jpg 640w, /cloudray-blog/assets/wordpress/2012/12/vsi6.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vsi6.jpg 300w" sizes="auto, (max-width: 640px) 100vw, 640px" /></a></address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;">This prompt may be due to an installation of Adobe already present on the system(base image)? The Target setup will not overwrite an existing installation. The Target setup version of Adobe Reader should not show either of these dialogs.</address>
<address style="text-align:justify;">Reference: <a href="http://forums.adobe.com/message/2560486">http://forums.adobe.com/message/2560486</a></address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;"> <a href="/cloudray-blog/assets/wordpress/2012/12/vsi7.jpg" rel="attachment wp-att-248"><img loading="lazy" data-attachment-id="248" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vsi7.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vsi7.jpg" data-orig-size="713,504" data-comments-opened="1" data-image-title="vsi7" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vsi7.jpg" class="aligncenter size-full wp-image-248" alt="vsi7" src="/cloudray-blog/assets/wordpress/2012/12/vsi7.jpg" width="640" height="452" srcset="/cloudray-blog/assets/wordpress/2012/12/vsi7.jpg 640w, /cloudray-blog/assets/wordpress/2012/12/vsi7.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vsi7.jpg 300w, /cloudray-blog/assets/wordpress/2012/12/vsi7.jpg 713w" sizes="auto, (max-width: 640px) 100vw, 640px" /></a></address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;"> <a href="/cloudray-blog/assets/wordpress/2012/12/vsi8.jpg" rel="attachment wp-att-249"><img loading="lazy" data-attachment-id="249" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vsi8.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vsi8.jpg" data-orig-size="1155,783" data-comments-opened="1" data-image-title="vsi8" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vsi8.jpg" class="aligncenter size-full wp-image-249" alt="vsi8" src="/cloudray-blog/assets/wordpress/2012/12/vsi8.jpg" width="640" height="433" srcset="/cloudray-blog/assets/wordpress/2012/12/vsi8.jpg 640w, /cloudray-blog/assets/wordpress/2012/12/vsi8.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vsi8.jpg 300w, /cloudray-blog/assets/wordpress/2012/12/vsi8.jpg 768w, /cloudray-blog/assets/wordpress/2012/12/vsi8.jpg 1024w, /cloudray-blog/assets/wordpress/2012/12/vsi8.jpg 1155w" sizes="auto, (max-width: 640px) 100vw, 640px" /></a></address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;">Reference:</address>
<address style="text-align:justify;">Go to  <a href="http://helpx.adobe.com/acrobat/kb/cant-click-accept-acrobat-reader.html">http://helpx.adobe.com/acrobat/kb/cant-click-accept-acrobat-reader.html</a>.  Advanced solution 3 in particular. You can add those registry keys to your base image. Alternatively you can use the HKCU key of the registry key mentioned in the article and add the registry key to C:\Program Files\Login Consultants\VSI\Files\shellsettings.reg</address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;">Uninstall Adobe Reader on the base image.</address>
<address style="text-align:justify;">Reinstall Adobe Reader with below command silently so to avoid license agreement  and download patches popups:</address>
<address style="text-align:justify;">C:\Users\puray&gt;C:\install_reader10_en_gtbd_aih.exe /sAll /rs /l /msi &#8220;/qb-! /norestart ALLUSERS=1 EULA_ACCEPT=YES SUPPRESS_APP_LAUNCH=YES&#8221;</address>
<h1 style="text-align:justify;"></h1>
<h3 style="text-align:justify;"><strong>There are no results or log files are invalid</strong></h3>
<address style="text-align:justify;"> <a href="/cloudray-blog/assets/wordpress/2012/12/vsi9.jpg" rel="attachment wp-att-250"><img loading="lazy" data-attachment-id="250" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vsi9.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vsi9.jpg" data-orig-size="460,179" data-comments-opened="1" data-image-title="vsi9" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vsi9.jpg" class="aligncenter size-full wp-image-250" alt="vsi9" src="/cloudray-blog/assets/wordpress/2012/12/vsi9.jpg" width="460" height="179" srcset="/cloudray-blog/assets/wordpress/2012/12/vsi9.jpg 460w, /cloudray-blog/assets/wordpress/2012/12/vsi9.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vsi9.jpg 300w" sizes="auto, (max-width: 460px) 100vw, 460px" /></a></address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;"><b>Possible Cause</b></address>
<address>
<ul style="text-align:justify;">
<li>If the data (logs generated from test) you select does not have VSImax reached is considered an invalid data. Hence analyzer throws this error. Ensure you’re the test that you run is successful which means it must have reached VSImax.</li>
<li>If you still get the error, try to replace the files in C:\Program Files\Login Consultants\VSI\Analyzer (copy from installation folder)</li>
</ul>
</address>
<h3 style="text-align:justify;"><strong>VSI Management Console – unhandled exception has occurred in your application</strong></h3>
<address style="text-align:justify;"> <a href="/cloudray-blog/assets/wordpress/2012/12/vsi101.jpg"><img loading="lazy" data-attachment-id="1227" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vsi101.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vsi101.jpg" data-orig-size="635,478" data-comments-opened="1" data-image-title="vsi10" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vsi101.jpg" class="alignleft size-full wp-image-1227" alt="vsi10" src="/cloudray-blog/assets/wordpress/2012/12/vsi101.jpg" width="635" height="478" srcset="/cloudray-blog/assets/wordpress/2012/12/vsi101.jpg 635w, /cloudray-blog/assets/wordpress/2012/12/vsi101.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vsi101.jpg 300w" sizes="auto, (max-width: 635px) 100vw, 635px" /></a></address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;"> <b>Possible Cause</b></address>
<address style="text-align:justify;">This may occur while opening the VSI management console first time after installation,  if .NET 3.5 framework is missing in your launcher machine. Even if you’ve 4.0 .NET framework (since it is not backward compatible) you still will get the error, so 3.5 is pre-requisite. The VSI management console is the component that needs the .NET framework (and the analyzer). The VSI launcher doesn’t need the .NET framework.</address>
<address style="text-align:justify;"> </address>
<h3 style="text-align:justify;"><strong>Bullzip PDF printer – do you want to overwrite it?</strong></h3>
<address style="text-align:justify;"> <a href="/cloudray-blog/assets/wordpress/2012/12/vsi111.jpg" rel="attachment wp-att-252"><img loading="lazy" data-attachment-id="252" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vsi111.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vsi111.jpg" data-orig-size="576,375" data-comments-opened="1" data-image-title="vsi11" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vsi111.jpg" class="aligncenter size-full wp-image-252" alt="vsi11" src="/cloudray-blog/assets/wordpress/2012/12/vsi111.jpg" width="576" height="375" srcset="/cloudray-blog/assets/wordpress/2012/12/vsi111.jpg 576w, /cloudray-blog/assets/wordpress/2012/12/vsi111.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vsi111.jpg 300w" sizes="auto, (max-width: 576px) 100vw, 576px" /></a></address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;">The first dialog is caused by Adobe Reader not closing (properly). It keeps the PDF file in use and causes VSI to be unable to clean it up between test loops.</address>
<address style="text-align:justify;"> </address>
<h3 style="text-align:justify;"><strong>Citrix Receiver – do you want to optimize content designed for Flash</strong></h3>
<address style="text-align:justify;"> <a href="/cloudray-blog/assets/wordpress/2012/12/vsi12.jpg" rel="attachment wp-att-253"><img loading="lazy" data-attachment-id="253" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vsi12.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vsi12.jpg" data-orig-size="574,365" data-comments-opened="1" data-image-title="vsi12" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vsi12.jpg" class="aligncenter size-full wp-image-253" alt="vsi12" src="/cloudray-blog/assets/wordpress/2012/12/vsi12.jpg" width="574" height="365" srcset="/cloudray-blog/assets/wordpress/2012/12/vsi12.jpg 574w, /cloudray-blog/assets/wordpress/2012/12/vsi12.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vsi12.jpg 300w" sizes="auto, (max-width: 574px) 100vw, 574px" /></a></address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;">Prompt is coming via Citrix Receiver that is installed on the LoginVSI launcher server. Applying policy as mentioned here <a href="http://support.citrix.com/proddocs/topic/xenapp65-admin/hd-flash-enable-client-ad.html">http://support.citrix.com/proddocs/topic/xenapp65-admin/hd-flash-enable-client-ad.html</a></address>
<address style="text-align:justify;"><b>To enable Flash Redirection on the user device</b></address>
<address style="text-align:justify;">Configure <b>Enable HDX MediaStream Flash Redirection on the user device</b> to determine whether Flash Redirection is enabled on your users&#8217; Windows devices. If no configuration is set, one of the following will occur, based on your users&#8217; environment:</address>
<address style="text-align:justify;"><b>Desktop Lock is used:</b> Flash Redirection is enabled by default.</address>
<address style="text-align:justify;"><b>All other conditions:</b> The user receives a dialog box the first time they access Flash content in each session in which the user can enable HDX MediaStream Flash Redirection.</address>
<address style="text-align:justify;">In the Group Policy Object Editor, expand either the <b>Computer Configuration</b> or <b>User Configuration</b> node.</address>
<address style="text-align:justify;">Expand the <b>Administrative Templates</b> and <b>Classic Administrative Templates (ADM)</b> nodes and select <b>HDX MediaStream Flash Redirection &#8211; Client</b>.</address>
<address style="text-align:justify;">From the <b>Setting</b> list, select <b>Enable HDX MediaStream Flash Redirection on the user device</b> and click <b>policy setting</b>.</address>
<address style="text-align:justify;">Select <b>Not Configured</b>, <b>Enabled</b>, or <b>Disabled</b>.</address>
<address style="text-align:justify;">If you selected <b>Enabled</b>, from the <b>Use HDX MediaStream Flash Redirection</b> list, select <b>Always</b>, <b>Ask</b>, <b>Never</b>, or <b>Only with Second Generation</b>.</address>
<address style="text-align:justify;"><b>Note:</b> Selecting <b>Ask</b> results in users receiving the Citrix Receiver &#8211; Flash dialog box the first time they access Flash content in each session in which the user can enable Flash Redirection. If the user does not enable Flash Redirection, the Flash content is played on the server. Selecting <b>Always</b>, <b>Never</b>, and <b>Only with Second Generation</b> does not result in this dialog box. Select <b>Always</b> to always use Flash Redirection to play Flash content on the user device. Select <b>Never</b> to never use Flash Redirection and have Flash content play on the server. Select <b>Only with Second Generation</b> to use the latest Flash Redirection functionality when the required configuration is present and revert to server-side rendering when the required configuration is not present.</address>
<address style="text-align:justify;"> <a href="/cloudray-blog/assets/wordpress/2012/12/vsi131.jpg"><img loading="lazy" data-attachment-id="1224" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vsi131.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vsi131.jpg" data-orig-size="730,547" data-comments-opened="1" data-image-title="vsi13" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vsi131.jpg" class="alignleft size-full wp-image-1224" alt="vsi13" src="/cloudray-blog/assets/wordpress/2012/12/vsi131.jpg" width="640" height="479" srcset="/cloudray-blog/assets/wordpress/2012/12/vsi131.jpg 640w, /cloudray-blog/assets/wordpress/2012/12/vsi131.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vsi131.jpg 300w, /cloudray-blog/assets/wordpress/2012/12/vsi131.jpg 730w" sizes="auto, (max-width: 640px) 100vw, 640px" /></a></address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;">Enable HDX flash redirection, setting to ‘Never’ which means Flash Redirection and have Flash content play on the server. Apply it on Computer Configuration.</address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;">
<h3><strong>Kid-key-Lock – good for uninterrupted test runs but is it really useful?</strong></h3>
<p>Is it kid-key really needed? Ideally it locks your virtual desktop(s) session(s) and gives an uninterrupted LoginVSI scripts to run without any external interruption. This tool disables any keyboard inputs.</p>
<p>Therefore, during the test when VM is hung and needs your intervention, it does not let you do anything. So your complete test is unsuccessful just because of one session.  Force you to login in safe mode or uninstall this tool from the base image.</p>
<p><a href="/cloudray-blog/assets/wordpress/2012/12/kk.jpg"><img loading="lazy" data-attachment-id="357" data-permalink="/cloudray-blog/assets/wordpress/2012/12/kk.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/kk.jpg" data-orig-size="256,140" data-comments-opened="1" data-image-title="kk" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/kk.jpg" class="alignleft size-full wp-image-357" alt="kk" src="/cloudray-blog/assets/wordpress/2012/12/kk.jpg" width="256" height="140" srcset="/cloudray-blog/assets/wordpress/2012/12/kk.jpg 256w, /cloudray-blog/assets/wordpress/2012/12/kk.jpg 150w" sizes="auto, (max-width: 256px) 100vw, 256px" /></a></p>
<p><b>Note</b>: For a successful test, you should not intervene during test runs. Based on experiences mostly it is your environment which is responsible for unsuccessful or interrupted test runs.</p>
</address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;">More to follow&#8230;&#8230;</address>
<address style="text-align:justify;"> </address>
<address style="text-align:justify;">
<pre>##################################################################
Special Thanks to Mark Plettenberg, Dennis Geerlings &amp; Omar Bouhajfor their continued support, "tips &amp; tricks" throughout my POC.
##################################################################</pre>
</address>
