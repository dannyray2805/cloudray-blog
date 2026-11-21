---
title: "vCenter Server Installation: Creating a 64bit DSN for vCenter Server"
pubDate: 2012-12-09
description: "Creating a 64bit DSN for vCenter Server NOTE: (as per vmware administrative guide) It’s important to understand which kind of DSN you have. On an x64 system, you can create an ODBC connection(DSN) on the 32-bit side of the system or on the 64-bit side of the system. 32-bit applic"
category: "Enterprise Virtualization"
tags: ["vSphere 5","vSphere"]
draft: false
---

<h6>Creating a 64bit DSN for vCenter Server</h6>
<h6> </h6>
<h6><strong>NOTE: </strong>(as per vmware administrative guide)</h6>
<h6>It’s important to understand which kind of DSN you have. On an x64 system, you can create an ODBC connection(DSN) on the 32-bit side of the system or on the 64-bit side of the system. 32-bit applications will only see ODBC connections created in the 32-bit side, and 64-bits applications will only see ODBC connections from the 64-bit side. Each kind of application has is own registry. To setup DSN for 32-bit application you must use: %WINDIR%\SysWOW64\odbcad32.exe  and for 64-bit application you must use:  %WINDIR%\System32\odbcad32.exe</h6>
<h6> </h6>
<h6> </h6>
<h6>The vCenter Server system must have a 64-bit DSN. This requirement applies to all supported databases.</h6>
<h6><b>Note</b>: Update Manager still requires the use of a 32-bit DSN. For more information on creating the DSN, see Minimum requirements for installing Update Manager 5.0 (2005084).</h6>
<h6>To create a 64-bit DSN for vCenter Server:</h6>
<ol>
<li>Select Control Panel &gt; Administrative Tools &gt; Data Sources (ODBC).</li>
</ol>
<h6> <a href="/cloudray-blog/assets/wordpress/2012/12/vc2.jpg"><img loading="lazy" width="455" height="332" id="i-287" class="size-full wp-image" alt="Image" src="/cloudray-blog/assets/wordpress/2012/12/vc2.jpg" srcset="/cloudray-blog/assets/wordpress/2012/12/vc2.jpg 455w, /cloudray-blog/assets/wordpress/2012/12/vc2.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vc2.jpg 300w, /cloudray-blog/assets/wordpress/2012/12/vc2.jpg 465w" sizes="auto, (max-width: 455px) 100vw, 455px" /></a></h6>
<ol>
<li>If you do not see SQL Server Native Client 10.0 in the above windows, download the sqlcli.msi package from the Microsoft website located <a href="http://www.microsoft.com/downloads/en/details.aspx?FamilyID=CEB4346F-657F-4D28-83F5-AAE0C5C83D52">here</a> (Microsoft® SQL Server® 2008 R2 Feature Pack).</li>
<li>Use the application to create a system DSN and choose the appropriate driver according to the requirements by the database vendor.</li>
</ol>
<h6><b>Note</b>: For example, if you have a Microsoft SQL database, create the system DSN for the SQL Native Client driver.</h6>
<h6> <a href="/cloudray-blog/assets/wordpress/2012/12/vc3.jpg"><img loading="lazy" width="445" height="366" id="i-289" class="size-full wp-image" alt="Image" src="/cloudray-blog/assets/wordpress/2012/12/vc3.jpg" srcset="/cloudray-blog/assets/wordpress/2012/12/vc3.jpg 445w, /cloudray-blog/assets/wordpress/2012/12/vc3.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vc3.jpg 300w, /cloudray-blog/assets/wordpress/2012/12/vc3.jpg 455w" sizes="auto, (max-width: 445px) 100vw, 445px" /></a></h6>
<ol>
<li>Test the connectivity.</li>
</ol>
<h6> <a href="/cloudray-blog/assets/wordpress/2012/12/vc4.jpg"><img loading="lazy" width="350" height="362" id="i-290" class="size-full wp-image" alt="Image" src="/cloudray-blog/assets/wordpress/2012/12/vc4.jpg" srcset="/cloudray-blog/assets/wordpress/2012/12/vc4.jpg 350w, /cloudray-blog/assets/wordpress/2012/12/vc4.jpg 145w, /cloudray-blog/assets/wordpress/2012/12/vc4.jpg 290w, /cloudray-blog/assets/wordpress/2012/12/vc4.jpg 360w" sizes="auto, (max-width: 350px) 100vw, 350px" /></a></h6>
<h6> </h6>
