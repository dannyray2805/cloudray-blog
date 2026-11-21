---
title: "VMware Horizon Application Manager – Cannot initialize property ‘vami.netm- ask0.service -va’"
pubDate: 2013-01-18
description: "Scenario I am doing a PoC of Horizon Application Manager. Downloaded the 2 components (OVF format) – service-va-.5.2.0-885307_OVF10 (Application Manager/Operator web interface)connector-1.5.2.0-893483_OVF10 (Connector) First thing is to import & deploy the Application Manager OVF"
category: "Enterprise Virtualization"
tags: ["VMware Horizon Application Manager","vSphere 5"]
draft: false
---

<address><strong>Scenario</strong> </address>
<address><em>I am doing a PoC of Horizon Application Manager. Downloaded the 2 components (OVF format) &#8211; </em><em>service-va-.5.2.0-885307_OVF10 (Application Manager/Operator web interface)</em><em>connector-1.5.2.0-893483_OVF10 (Connector)</em></address>
<address><em>First thing is to import &amp; deploy the Application Manager OVF which is named service-va by default in vCenter. </em>Once installed, and when I power On the virtual appliance it throws the below error:</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/10/horimgr3.png"><img loading="lazy" data-attachment-id="1719" data-permalink="/cloudray-blog/assets/wordpress/2013/10/horimgr3.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/10/horimgr3.png" data-orig-size="496,193" data-comments-opened="1" data-image-title="horimgr3" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/10/horimgr3.png" class="alignleft size-medium wp-image-1719" alt="horimgr3" src="/cloudray-blog/assets/wordpress/2013/10/horimgr3.png" width="300" height="116" srcset="/cloudray-blog/assets/wordpress/2013/10/horimgr3.png 300w, /cloudray-blog/assets/wordpress/2013/10/horimgr3.png 150w, /cloudray-blog/assets/wordpress/2013/10/horimgr3.png 496w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a></address>
<address><strong>Error in vCenter Tasks tab:</strong></address>
<address>Power On virtual machine service-va Cannot  initialize  property  &#8216;vami.netm- ask0.service -va&#8217;.  Network &#8216;VM  Network&#8217;  has no  associated  network  protocol  profile. System vcenter.domain.com 1/18/2013 2:12:22 AM 1/18/2013 2:12:22 AM 1/18/2013 2:12:25 AM</address>
<address><strong>Cause</strong>:</address>
<address>This happens when you do  not configure IP Pools under Datacenter in vCenter inventory. Application Manager OVF format pre-requisite is to have all assigned networks associated with an IP Pool. During the importing of the OVF you may come across the below screen with comments in Red if you do not have IP pool created for the assigned network.</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/01/horimgr1.png"><img loading="lazy" class="wp-image alignleft" id="i-326" alt="Image" src="/cloudray-blog/assets/wordpress/2013/01/horimgr1.png" width="394" height="374" srcset="/cloudray-blog/assets/wordpress/2013/01/horimgr1.png 394w, /cloudray-blog/assets/wordpress/2013/01/horimgr1.png 150w, /cloudray-blog/assets/wordpress/2013/01/horimgr1.png 300w, /cloudray-blog/assets/wordpress/2013/01/horimgr1.png 714w" sizes="auto, (max-width: 394px) 100vw, 394px" /></a></address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address><strong><strong>How to create an IP Pool:</strong></strong></address>
<address>1) In vCenter inventory, click your Datacenter under which your Horizon Application Manager is deployed.<br />
2) Go to the “IP Pools” tab<br />
3) Click “Add”</address>
<address> </address>
<address><a href="/cloudray-blog/assets/wordpress/2013/10/horimgr4.png"><img loading="lazy" data-attachment-id="1723" data-permalink="/cloudray-blog/assets/wordpress/2013/10/horimgr4.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/10/horimgr4.png" data-orig-size="862,490" data-comments-opened="1" data-image-title="horimgr4" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/10/horimgr4.png" class="alignleft size-medium wp-image-1723" alt="horimgr4" src="/cloudray-blog/assets/wordpress/2013/10/horimgr4.png" width="300" height="170" srcset="/cloudray-blog/assets/wordpress/2013/10/horimgr4.png 300w, /cloudray-blog/assets/wordpress/2013/10/horimgr4.png 600w, /cloudray-blog/assets/wordpress/2013/10/horimgr4.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a></address>
<address><span style="font-size:16px;">Fill o</span><span style="font-size:16px;">ut the details:</span></address>
<address>IP pool Name: (mandatory, specify as per your logic)</address>
<address><strong>IPv4 tab</strong></address>
<address>Subnet: (You may use <a title="Subnet Calculator" href="http://www.subnet-calculator.com/subnet.php?net_class=A" target="_blank">Subnet Calculator</a> if you are not sure)</address>
<address>Gateway:</address>
<address>Enable IP pool: (tick this if needed in your environment)</address>
<address><strong>DNS tab</strong></address>
<address>Enter your DNS domain name (FQDN/name server)</address>
<address>IPv4 DNS server: (IP or FQDN of your DNS server)</address>
<address>Fill in other details as per your environment if needed.</address>
<address><span style="line-height:1.5;">Rest of the options such as Enable IP Pool or tabs &#8211; leave them as-is for now. All the OVF checks if there is IP pool associated with the assigned network. </span></address>
<address> </address>
<address><strong>NOTE</strong>: In my lab, I did not had to enable IP Pool since I was using the entire subnet so no specific range was not needed. But you may have to enable IP pool if you&#8217;re allowed to use only a certain range in the subnet. So make change accordingly. Similar post by Duncan for vCOps &#8211; http://www.yellow-bricks.com/2012/02/02/creating-an-ip-pool-for-vc-ops/ with minor difference such as Associations value(s)</address>
<address> </address>
<address>More to follow as I make a progress around Horizon Application Manager, ThinApp integration etc.</address>
