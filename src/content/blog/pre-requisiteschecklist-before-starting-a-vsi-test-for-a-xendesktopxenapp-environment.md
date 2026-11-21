---
title: "Pre-requisites/Checklist before starting a LoginVSI test for a XenDesktop/XenApp environment"
pubDate: 2012-12-08
description: "Desktop Studio All XenDesktop (XD) virtual machines are in Ready/Registered state/Powered-On Sometimes, you may reboot the controller/broker server, not necessary all the time. Maintenance mode should be disabled Power Management (Assignments > Edit Desktop Group > Power manageme"
category: "Enterprise Virtualization"
tags: ["LoginVSI"]
draft: false
---

<address><strong>Desktop Studio</strong></address>
<ul>
<li>
<address>All XenDesktop (XD) virtual machines are in Ready/Registered state/Powered-On</address>
</li>
<li>
<address>Sometimes, you may reboot the controller/broker server, not necessary all the time.</address>
</li>
<li>
<address>Maintenance mode should be disabled</address>
</li>
<li>
<address>Power Management (Assignments &gt; Edit Desktop Group &gt; Power management &#8211; drag the line to enable powering on of the sessions you wish to benchmark)</address>
</li>
<li>
<address>Make sure once you initiate a power on of all sessions,</address>
<ul>
<li>
<address>State should be in Ready</address>
</li>
<li>
<address>No users connected (not &#8216;In Use&#8217;)</address>
</li>
<li>
<address>Power state is On</address>
</li>
</ul>
</li>
<li>
<address>Maintenance Mode is disabled for individual XDs inside the pool.</address>
</li>
</ul>
<address>
<div><strong>Virtual Infrastructure Management Console (vCenter/XenCenter)</strong></div>
<div>
<ul>
<li>All XD VMs are online, with guest memory (0-10)% utilization</li>
<li>The ESXi hosts are in normal utilization with no other non-benchmarking workloads online.</li>
</ul>
</div>
<div><strong>LoginVSI environment</strong></div>
<div>
<ul>
<li>Make sure all the launcher VMs are online, RDP&#8217;ed, launcher-agent is running.</li>
<li>All components &#8211; XD VMs, ESXi hosts, launcher VMs are rebooted after every tests.</li>
</ul>
</div>
</address>
