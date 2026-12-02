
import "./sultan.css"
import { Link } from "react-router-dom";


export default function Sultan() {
  return (
    <>
      <h1>Ottoman Empire Sultans</h1>
        <p>Discover the lives and achievements of the Ottoman rulers.</p>
           <main class="sultan-container">
  
        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6EJYrddmzonf4amrsu2lRMDBbcwNuas5SWpqGhjftFg&s=10" alt="Osman I"/>
            <h2>Sultan Osman I</h2>
            <ul>
                <li><b>Full Name:</b> Osman Ghazi</li>
                <li><b>Birth Date:</b> Around 1258 AD</li>
                <li><b>Birth Place:</b> Söğüt, Anatolia</li>
                <li><b>Death Date:</b> Around 1324–1326 AD</li>
                <li><b>Father:</b> Ertuğrul Ghazi</li>
                <li><b>Wife:</b> Malhun Hatun, Rabia Bala Hatun</li>
                <li><b>Title:</b> First Ottoman Sultan</li>
                <li><b>Reign:</b> Around 1299–1324/1326</li>
                <li><b>Important Work:</b> Founded the Ottoman dynasty.</li>
            </ul>
            <p>
                Sultan Osman I was the founder of the Ottoman Empire.
                He united Turkish tribes and expanded his territory.
                Around 1299, he established an independent Ottoman state.
                His leadership created the foundation of an empire
                that lasted for more than 600 years.
            </p>
            <button>
                <Link to="/sultan/osman-i" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY3kGEqHsKOpCx_tgqkR7rluR4u2lzGIJGakWxXJ7o9w&s=10" alt="Orhan I"/>
            <h2>Sultan Orhan I</h2>
            <ul>
                <li><b>Full Name:</b> Orhan Ghazi</li>
                <li><b>Birth Date:</b> Around 1281 AD</li>
                <li><b>Birth Place:</b> Söğüt, Anatolia</li>
                <li><b>Death Date:</b> Around 1362 AD</li>
                <li><b>Father:</b> Osman I</li>
                <li><b>Wife:</b> Nilüfer Hatun, Asporça Hatun</li>
                <li><b>Title:</b> Second Ottoman Sultan</li>
                <li><b>Reign:</b> Around 1324–1362 AD</li>
                <li><b>Important Work:</b> Conquered Bursa in 1326.</li>
            </ul>
            <p>
                Sultan Orhan I was the second ruler of the Ottoman
                dynasty. He captured Bursa and made it the Ottoman
                capital. He expanded Ottoman territories into
                northwestern Anatolia and Europe. He also improved
                the military and administration system.
            </p>
            <button><Link to="/sultan/orhan-i" className="read-btn">Read History</Link></button>
        </div>

        <div class="sultan-card">
            <img src="data:image/jpeg;base64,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" alt="Murad I"/>
            <h2>Sultan Murad I</h2>
            <ul>
                <li><b>Full Name:</b> Murad I (Murad Ghazi)</li>
                <li><b>Birth Date:</b> Around 1326 AD</li>
                <li><b>Birth Place:</b> Bursa, Ottoman Empire</li>
                <li><b>Death Date:</b> 1389 AD</li>
                <li><b>Father:</b> Orhan I</li>
                <li><b>Wife:</b> Gülçiçek Hatun</li>
                <li><b>Title:</b> Third Ottoman Sultan</li>
                <li><b>Reign:</b> 1362–1389 AD</li>
                <li><b>Important Work:</b> Expanded the empire into the Balkans.</li>
            </ul>
            <p>
                Sultan Murad I was the third ruler of the Ottoman
                Empire. He expanded the empire into southeastern
                Europe and strengthened Ottoman control in the
                Balkans. He made Edirne an important Ottoman capital.
                He died during the Battle of Kosovo in 1389.
            </p>
            <button><Link to="/sultan/murad-i" className="read-btn">Read History</Link></button>
        </div>

        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjws-NE98-qLZbagWotIaN91FtZFZkld5mgEl0Y7SAfQ&s=10" alt="Bayezid I"/>
            <h2>Sultan Bayezid I</h2>
            <ul>
                <li><b>Full Name:</b> Yıldırım Bayezid</li>
                <li><b>Birth Date:</b> Around 1360 AD</li>
                <li><b>Birth Place:</b> Ottoman Anatolia</li>
                <li><b>Death Date:</b> 1403 AD</li>
                <li><b>Father:</b> Murad I</li>
                <li><b>Wife:</b> Devlet Hatun and others</li>
                <li><b>Title:</b> Fourth Ottoman Sultan</li>
                <li><b>Reign:</b> 1389–1402 AD</li>
                <li><b>Important Work:</b> Won the Battle of Nicopolis in 1396.</li>
            </ul>
            <p>
                Sultan Bayezid I was known as Yıldırım, meaning
                The Thunderbolt. He expanded Ottoman territories
                in Anatolia and Europe. He won the Battle of
                Nicopolis in 1396 but was defeated by Timur
                at the Battle of Ankara in 1402.
            </p>
            <button><Link to="/sultan/bayezid-i" className="read-btn">Read History</Link></button>
        </div>

        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQecWfDjPOnmGSv4UYekr4TKs-LnQH1z2L-vuwC6bRKkw&s=10" alt="Mehmed I"/>
            <h2>Sultan Mehmed I</h2>
            <ul>
                <li><b>Full Name:</b> Mehmed Çelebi</li>
                <li><b>Birth Date:</b> 1389 AD</li>
                <li><b>Birth Place:</b> Bursa, Ottoman Empire</li>
                <li><b>Death Date:</b> 1421 AD</li>
                <li><b>Father:</b> Bayezid I</li>
                <li><b>Wife:</b> Emine Hatun and others</li>
                <li><b>Title:</b> Fifth Ottoman Sultan</li>
                <li><b>Reign:</b> 1413–1421 AD</li>
                <li><b>Important Work:</b> Reunited the Ottoman Empire.</li>
            </ul>
            <p>
                Sultan Mehmed I was the fifth ruler of the Ottoman
                Empire. He became Sultan in 1413 and ended the
                Ottoman Interregnum. He reunited the divided empire,
                restored political stability and strengthened
                the government.
            </p>
            <button><Link to="/sultan/mehmed-i" className="read-btn">Read History</Link></button>
        </div>

  
        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmy31aVyB3Qj78ysGw2KG4xY5GjQIIJ5pGNYhy9VcWHg&s=10" alt="Murad II"/>
            <h2>Sultan Murad II</h2>
            <ul>
                <li><b>Full Name:</b> Murad II</li>
                <li><b>Birth Date:</b> 1404 AD</li>
                <li><b>Birth Place:</b> Amasya, Ottoman Empire</li>
                <li><b>Death Date:</b> 1451 AD</li>
                <li><b>Father:</b> Mehmed I</li>
                <li><b>Wife:</b> Hüma Hatun, Mara Branković</li>
                <li><b>Title:</b> Sixth Ottoman Sultan</li>
                <li><b>Reign:</b> 1421–1444 and 1446–1451 AD</li>
                <li><b>Important Work:</b> Strengthened Ottoman power in the Balkans.</li>
            </ul>
            <p>
                Sultan Murad II was the sixth Ottoman ruler.
                He strengthened the empire through military
                campaigns and political reforms. He fought
                important battles including Varna in 1444
                and the Second Battle of Kosovo in 1448.
            </p>
            <button><Link to="/sultan/murad-ii" className="read-btn">Read History</Link></button>
        </div>

   
        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZiq2LNlsF2PsXDDTyVgiC4iIhdbyQlOppQLz_-E3urg&s=10" alt="Mehmed II"/>
            <h2>Sultan Mehmed II</h2>
            <ul>
                <li><b>Full Name:</b> Fatih Sultan Mehmed</li>
                <li><b>Birth Date:</b> 30 March 1432</li>
                <li><b>Birth Place:</b> Edirne, Ottoman Empire</li>
                <li><b>Death Date:</b> 3 May 1481</li>
                <li><b>Father:</b> Murad II</li>
                <li><b>Wife:</b> Gülbahar Hatun and others</li>
                <li><b>Title:</b> Seventh Ottoman Sultan</li>
                <li><b>Reign:</b> 1444–1446 and 1451–1481 AD</li>
                <li><b>Important Work:</b> Conquered Constantinople in 1453.</li>
            </ul>
            <p>
                Sultan Mehmed II was famously known as Fatih
                Sultan Mehmed, meaning Mehmed the Conqueror.
                His greatest achievement was conquering
                Constantinople in 1453, which ended the
                Byzantine Empire. He expanded Ottoman
                territories in Europe and Asia.
            </p>
            <button><Link to="/sultan/mehmed-ii" className="read-btn">Read History</Link></button>
        </div>
        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQxMUyBGv2vhABm-HDDCANq2ov1eGByA5AZro-l2kHuw&s=10" alt="Bayezid II"/>
            <h2>Sultan Bayezid II</h2>
            <ul>
                <li><b>Full Name:</b> Bayezid II</li>
                <li><b>Birth Date:</b> 3 December 1447</li>
                <li><b>Birth Place:</b> Dimetoka</li>
                <li><b>Death Date:</b> 26 May 1512</li>
                <li><b>Father:</b> Mehmed II</li>
                <li><b>Wife:</b> Şirin Hatun and others</li>
                <li><b>Title:</b> Eighth Ottoman Sultan</li>
                <li><b>Reign:</b> 1481–1512</li>
                <li><b>Important Work:</b> Strengthened the empire and supported education.</li>
            </ul>
            <p>
                Bayezid II was the eighth Ottoman Sultan. He focused on
                strengthening the administration, supporting Islamic
                institutions and developing the empire. During his reign,
                many Jewish refugees from Spain were welcomed into Ottoman lands.
            </p>
            <button><Link to="/sultan/bayezid-ii" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY9t959zOVuIgqRek8kAe3aQuVbxYlMEx7wF-_LufjGA&s=10" alt="Selim I"/>
            <h2>Sultan Selim I</h2>
            <ul>
                <li><b>Full Name:</b> Yavuz Sultan Selim</li>
                <li><b>Birth Date:</b> 10 October 1470</li>
                <li><b>Birth Place:</b> Amasya</li>
                <li><b>Death Date:</b> 22 September 1520</li>
                <li><b>Father:</b> Bayezid II</li>
                <li><b>Wife:</b> Hafsa Sultan</li>
                <li><b>Title:</b> Ninth Ottoman Sultan</li>
                <li><b>Reign:</b> 1512–1520</li>
                <li><b>Important Work:</b> Conquered Egypt and the Mamluk territories.</li>
            </ul>
            <p>
                Selim I was known as Yavuz Sultan Selim. He expanded
                Ottoman territory into Syria, Egypt and the Hejaz.
                His victories greatly increased the empire's influence
                in the Islamic world.
            </p>
            <button><Link to="/sultan/selim-i" className="read-btn">Read History</Link></button>
        </div>

        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSP_bI7BGzFF2dsW0IUa_i-khKRiIas09UNjETXX1_1Q&s=10" alt="Suleiman I"/>
            <h2>Sultan Suleiman I</h2>
            <ul>
                <li><b>Full Name:</b> Kanuni Sultan Suleiman</li>
                <li><b>Birth Date:</b> 6 November 1494</li>
                <li><b>Birth Place:</b> Trabzon</li>
                <li><b>Death Date:</b> 6 September 1566</li>
                <li><b>Father:</b> Selim I</li>
                <li><b>Wife:</b> Hürrem Sultan</li>
                <li><b>Title:</b> Tenth Ottoman Sultan</li>
                <li><b>Reign:</b> 1520–1566</li>
                <li><b>Important Work:</b> Expanded the empire and reformed its laws.</li>
            </ul>
            <p>
                Suleiman I was one of the most famous Ottoman rulers.
                He was known as the Magnificent and the Lawgiver.
                During his reign, the Ottoman Empire reached great
                political, military, architectural and cultural power.
            </p>
            <button><Link to="/sultan/suleiman-i" className="read-btn">Read History</Link></button>
        </div>

        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSG1-StDP2TWvsL36tb4htJd1Pmsd_lfgOcffEspeVjmw&s=10" alt="Selim II"/>
            <h2>Sultan Selim II</h2>
            <ul>
                <li><b>Full Name:</b> Selim II</li>
                <li><b>Birth Date:</b> 28 May 1524</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 15 December 1574</li>
                <li><b>Father:</b> Suleiman I</li>
                <li><b>Wife:</b> Nurbanu Sultan</li>
                <li><b>Title:</b> Eleventh Ottoman Sultan</li>
                <li><b>Reign:</b> 1566–1574</li>
                <li><b>Important Work:</b> Continued Ottoman expansion and development.</li>
            </ul>
            <p>
                Selim II became Sultan after the death of his father,
                Suleiman the Magnificent. During his reign, the Ottoman
                Empire continued to expand. The famous Selimiye Mosque
                was also built during this period.
            </p>
            <button><Link to="/sultan/selim-ii" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_x_fufjWsb6TjqdKtK_49lqn04yRbnyPL16XZe1KKNw&s=10" alt="Murad III"/>
            <h2>Sultan Murad III</h2>
            <ul>
                <li><b>Full Name:</b> Murad III</li>
                <li><b>Birth Date:</b> 4 July 1546</li>
                <li><b>Birth Place:</b> Manisa</li>
                <li><b>Death Date:</b> 16 January 1595</li>
                <li><b>Father:</b> Selim II</li>
                <li><b>Wife:</b> Safiye Sultan</li>
                <li><b>Title:</b> Twelfth Ottoman Sultan</li>
                <li><b>Reign:</b> 1574–1595</li>
                <li><b>Important Work:</b> Expanded Ottoman influence in the east.</li>
            </ul>
            <p>
                Murad III ruled the Ottoman Empire for more than twenty
                years. During his reign, the empire fought wars against
                the Safavid Empire and continued its influence in North
                Africa and the Mediterranean region.
            </p>
            <button><Link to="/sultan/murad-iii" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHc34aFBLtZJGezIPfsCm7-JwHkOrVpqoQqhTu6-v0tw&s=10" alt="Mehmed III"/>
            <h2>Sultan Mehmed III</h2>
            <ul>
                <li><b>Full Name:</b> Mehmed III</li>
                <li><b>Birth Date:</b> 26 May 1566</li>
                <li><b>Birth Place:</b> Manisa</li>
                <li><b>Death Date:</b> 22 December 1603</li>
                <li><b>Father:</b> Murad III</li>
                <li><b>Wife:</b> Handan Sultan</li>
                <li><b>Title:</b> Thirteenth Ottoman Sultan</li>
                <li><b>Reign:</b> 1595–1603</li>
                <li><b>Important Work:</b> Led the Ottoman army at the Battle of Keresztes.</li>
            </ul>
            <p>
                Mehmed III became Sultan in 1595. He personally took
                part in the military campaign against the Habsburgs
                and achieved victory at the Battle of Keresztes in 1596.
                His reign also faced financial and political challenges.
            </p>
            <button><Link to="/sultan/mehmed-iii" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuCGFFWuY_owIN_7mb0P4hk51uqRdb5kw0hngFbDhPIg&s=10" alt="Ahmed I"/>
            <h2>Sultan Ahmed I</h2>
            <ul>
                <li><b>Full Name:</b> Ahmed I</li>
                <li><b>Birth Date:</b> 18 April 1590</li>
                <li><b>Birth Place:</b> Manisa</li>
                <li><b>Death Date:</b> 22 November 1617</li>
                <li><b>Father:</b> Mehmed III</li>
                <li><b>Wife:</b> Kösem Sultan and Mahfiruz Hatun</li>
                <li><b>Title:</b> Fourteenth Ottoman Sultan</li>
                <li><b>Reign:</b> 1603–1617</li>
                <li><b>Important Work:</b> Built the Blue Mosque in Istanbul.</li>
            </ul>
            <p>
                Ahmed I became Sultan at a young age. He is especially
                remembered for building the famous Sultan Ahmed Mosque,
                also known as the Blue Mosque, in Istanbul. His reign
                included wars and important political changes.
            </p>
            <button><Link to="/sultan/ahmed-i" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2oMDAtR8gxrSK9Sif00a874gnMZsDwIQospJKVqjdDg&s=10" alt="Mustafa I"/>
            <h2>Sultan Mustafa I</h2>
            <ul>
                <li><b>Full Name:</b> Mustafa I</li>
                <li><b>Birth Date:</b> Around 1591</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 20 January 1639</li>
                <li><b>Father:</b> Mehmed III</li>
                <li><b>Wife:</b> No historically confirmed wife</li>
                <li><b>Title:</b> Fifteenth Ottoman Sultan</li>
                <li><b>Reign:</b> 1617–1618 and 1622–1623</li>
                <li><b>Important Work:</b> Ruled during a period of political change.</li>
            </ul>
            <p>
                Mustafa I was the brother of Ahmed I. He ruled the
                Ottoman Empire during two separate periods. His reigns
                were marked by political instability and struggles
                within the palace and government.
            </p>
            <button><Link to="/sultan/mustafa-i" className="read-btn">Read History</Link></button>
        </div>

        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3cVqeKoTvzM4rBxFSaMAqPQTZEQ3-zssdwbtC1fl1Lw&s=10" alt="Osman II"/>
            <h2>Sultan Osman II</h2>
            <ul>
                <li><b>Full Name:</b> Osman II (Genç Osman)</li>
                <li><b>Birth Date:</b> 3 November 1604</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 20 May 1622</li>
                <li><b>Father:</b> Ahmed I</li>
                <li><b>Wife:</b> Akile Hatun</li>
                <li><b>Title:</b> Sixteenth Ottoman Sultan</li>
                <li><b>Reign:</b> 1618–1622</li>
                <li><b>Important Work:</b> Attempted to reform the military.</li>
            </ul>
            <p>
                Osman II was known as Genç Osman, meaning Young Osman.
                He wanted to reform the Ottoman military and government.
                His plans created opposition among powerful groups,
                and he was removed from the throne in 1622.
            </p>
            <button><Link to="/sultan/osman-ii" className="read-btn">Read History</Link></button>
        </div>

        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBPrsWBP2kgec5z3Q_Y-9pS40t0gO-6a3O5wAzgkvJZg&s=10" alt="Murad IV"/>
            <h2>Sultan Murad IV</h2>
            <ul>
                <li><b>Full Name:</b> Murad IV</li>
                <li><b>Birth Date:</b> 27 July 1612</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 8 February 1640</li>
                <li><b>Father:</b> Ahmed I</li>
                <li><b>Wife:</b> Ayşe Sultan</li>
                <li><b>Title:</b> Seventeenth Ottoman Sultan</li>
                <li><b>Reign:</b> 1623–1640</li>
                <li><b>Important Work:</b> Recaptured Baghdad in 1638.</li>
            </ul>
            <p>
                Murad IV became Sultan as a child. Later, he took
                control of the government and strengthened central
                authority. One of his major achievements was the
                recapture of Baghdad from the Safavid Empire in 1638.
            </p>
            <button><Link to="/sultan/murad-iv" className="read-btn">Read History</Link></button>
        </div>

        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRdaY3fsamJ9wUjtkFobdqyCpcrvQZQe83EM3_m4nAgw&s=10" alt="Ibrahim I"/>
            <h2>Sultan Ibrahim I</h2>
            <ul>
                <li><b>Full Name:</b> Ibrahim I</li>
                <li><b>Birth Date:</b> 5 November 1615</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 18 August 1648</li>
                <li><b>Father:</b> Ahmed I</li>
                <li><b>Wife:</b> Turhan Sultan and others</li>
                <li><b>Title:</b> Eighteenth Ottoman Sultan</li>
                <li><b>Reign:</b> 1640–1648</li>
                <li><b>Important Work:</b> Maintained Ottoman rule during a difficult period.</li>
            </ul>
            <p>
                Ibrahim I succeeded his brother Murad IV in 1640.
                His reign faced financial difficulties and political
                disagreements. He was removed from the throne in 1648,
                and his son Mehmed IV became Sultan.
            </p>
            <button><Link to="/sultan/ibrahim-i" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCIucOVjSS-HhJ4FZrlhgQqEnvplK-NW4ImBisf86PaA&s=10" alt="Mehmed IV"/>
            <h2>Sultan Mehmed IV</h2>
            <ul>
                <li><b>Full Name:</b> Mehmed IV</li>
                <li><b>Birth Date:</b> 2 January 1642</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 6 January 1693</li>
                <li><b>Father:</b> Ibrahim I</li>
                <li><b>Wife:</b> Emetullah Rabia Gülnuş Sultan</li>
                <li><b>Title:</b> Nineteenth Ottoman Sultan</li>
                <li><b>Reign:</b> 1648–1687</li>
                <li><b>Important Work:</b> Ruled during the Köprülü reform period.</li>
            </ul>
            <p>
                Mehmed IV ruled for nearly forty years. He was interested
                in hunting and was known as the Hunter. During his reign,
                the Ottoman Empire experienced military campaigns,
                administrative reforms and the unsuccessful siege of Vienna in 1683.
            </p>
            <button><Link to="/sultan/mehmed-iv" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4fy0oSpjacCQyU6Vbf60W65vNMH-wOsWCmgvJLHomcA&s=10" alt="Suleiman II"/>
            <h2>Sultan Suleiman II</h2>
            <ul>
                <li><b>Full Name:</b> Suleiman II</li>
                <li><b>Birth Date:</b> 15 April 1642</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 22 June 1691</li>
                <li><b>Father:</b> Ibrahim I</li>
                <li><b>Wife:</b> Hatice Kadın</li>
                <li><b>Title:</b> Twentieth Ottoman Sultan</li>
                <li><b>Reign:</b> 1687–1691</li>
                <li><b>Important Work:</b> Supported efforts to recover lost territories.</li>
            </ul>
            <p>
                Suleiman II became Sultan during a difficult period
                for the empire. His reign included wars against the
                Habsburg forces. The Ottoman government worked to
                strengthen its military and recover lost lands.
            </p>
            <button><Link to="/sultan/suleiman-ii" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJMKVyOPJeyyB5VuRbxsbXzIwQ8PYj-bnBTgKnOlX_xQ&s=10" alt="Ahmed II"/>
            <h2>Sultan Ahmed II</h2>
            <ul>
                <li><b>Full Name:</b> Ahmed II</li>
                <li><b>Birth Date:</b> 25 February 1643</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 6 February 1695</li>
                <li><b>Father:</b> Ibrahim I</li>
                <li><b>Wife:</b> Rabia Sultan</li>
                <li><b>Title:</b> Twenty-first Ottoman Sultan</li>
                <li><b>Reign:</b> 1691–1695</li>
                <li><b>Important Work:</b> Continued the struggle against the Habsburgs.</li>
            </ul>
            <p>
                Ahmed II ruled during the Great Turkish War.
                His government faced military challenges in Europe
                and worked to protect Ottoman territories.
                He died in 1695 and was succeeded by Mustafa II.
            </p>
            <button><Link to="/sultan/ahmed-ii" className="read-btn">Read History</Link></button>
        </div>

        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4kTyi-asrD11tUCKo4by4oqEcsmkyVDD4JV7ZwpKcSQ&s=10" alt="Mustafa II"/>
            <h2>Sultan Mustafa II</h2>
            <ul>
                <li><b>Full Name:</b> Mustafa II</li>
                <li><b>Birth Date:</b> 6 February 1664</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 29 December 1703</li>
                <li><b>Father:</b> Mehmed IV</li>
                <li><b>Wife:</b> Saliha Sultan and others</li>
                <li><b>Title:</b> Twenty-second Ottoman Sultan</li>
                <li><b>Reign:</b> 1695–1703</li>
                <li><b>Important Work:</b> Signed the Treaty of Karlowitz period's peace settlement.</li>
            </ul>
            <p>
                Mustafa II became Sultan in 1695. His reign included
                major wars in Europe and the Treaty of Karlowitz in
                1699, through which the Ottoman Empire lost important
                territories. He was removed from the throne in 1703.
            </p>
            <button><Link to="/sultan/mustafa-ii" className="read-btn">Read History</Link></button>
        </div>

        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb9XA3O9oPjeWPLZqt8Ef4HTj0msNWNbyiRo3QiSXeRw&s=10" alt="Ahmed III"/>
            <h2>Sultan Ahmed III</h2>
            <ul>
                <li><b>Full Name:</b> Ahmed III</li>
                <li><b>Birth Date:</b> 30 December 1673</li>
                <li><b>Birth Place:</b> Dobruja region</li>
                <li><b>Death Date:</b> 1 July 1736</li>
                <li><b>Father:</b> Mehmed IV</li>
                <li><b>Wife:</b> Emine Muslihe Kadın and others</li>
                <li><b>Title:</b> Twenty-third Ottoman Sultan</li>
                <li><b>Reign:</b> 1703–1730</li>
                <li><b>Important Work:</b> Led the empire during the Tulip Period.</li>
            </ul>
            <p>
                Ahmed III ruled during a period known as the Tulip
                Period, which saw developments in art, architecture
                and culture. The first Ottoman Turkish printing press
                was established during his reign.
            </p>
            <button><Link to="/sultan/ahmed-iii" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlcnCS8RYB5rMym_eypnMBTrrDV2c1birvVthee9AXtg&s=10" alt="Mahmud I"></img>
            <h2>Sultan Mahmud I</h2>
            <ul>
                <li><b>Full Name:</b> Mahmud I</li>
                <li><b>Birth Date:</b> 2 August 1696</li>
                <li><b>Birth Place:</b> Edirne</li>
                <li><b>Death Date:</b> 13 December 1754</li>
                <li><b>Father:</b> Mustafa II</li>
                <li><b>Wife:</b> Several consorts</li>
                <li><b>Title:</b> Twenty-fourth Ottoman Sultan</li>
                <li><b>Reign:</b> 1730–1754</li>
                <li><b>Important Work:</b> Strengthened the military and supported architecture.</li>
            </ul>
            <p>
                Mahmud I became Sultan after the uprising of 1730.
                His reign included wars against Persia, Russia and
                Austria. He also supported architecture, education
                and public buildings throughout the empire.
            </p>
            <button><Link to="/sultan/mahmud-i" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF6NQrn7kxe-jsscRt5VxUyZihnq1LK2yaz1SqA815dg&s=10" alt="Osman III"></img>
            <h2>Sultan Osman III</h2>
            <ul>
                <li><b>Full Name:</b> Osman III</li>
                <li><b>Birth Date:</b> 2 January 1699</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 30 October 1757</li>
                <li><b>Father:</b> Mustafa II</li>
                <li><b>Wife:</b> Several consorts</li>
                <li><b>Title:</b> Twenty-fifth Ottoman Sultan</li>
                <li><b>Reign:</b> 1754–1757</li>
                <li><b>Important Work:</b> Supported public and religious institutions.</li>
            </ul>
            <p>
                Osman III ruled for a short period from 1754 to 1757.
                His reign was mostly peaceful compared with earlier
                periods. He supported religious buildings and public
                institutions in the Ottoman capital.
            </p>
            <button><Link to="/sultan/osman-iii" className="read-btn">Read History</Link></button>
        </div>

        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDvnXP26NutoikgFF7HBwEbvu0uDJ-22j57HLAykjzzw&s=10" alt="Mustafa III"></img>
            <h2>Sultan Mustafa III</h2>
            <ul>
                <li><b>Full Name:</b> Mustafa III</li>
                <li><b>Birth Date:</b> 28 January 1717</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 21 January 1774</li>
                <li><b>Father:</b> Ahmed III</li>
                <li><b>Wife:</b> Mihrişah Kadın and others</li>
                <li><b>Title:</b> Twenty-sixth Ottoman Sultan</li>
                <li><b>Reign:</b> 1757–1774</li>
                <li><b>Important Work:</b> Tried to modernize the Ottoman military.</li>
            </ul>
            <p>
                Mustafa III understood the need for military and
                administrative improvements. He supported reforms
                and attempted to modernize the army. His reign
                included a major war with Russia.
            </p>
            <button><Link to="/sultan/mustafa-iii" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgx7KZD-oVvSpoaXeiN9iRgEBaFPh0uJ_mNfDzJvwykQ&s=10" alt="Abdul Hamid I"></img>
            <h2>Sultan Abdul Hamid I</h2>
            <ul>
                <li><b>Full Name:</b> Abdul Hamid I</li>
                <li><b>Birth Date:</b> 20 March 1725</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 7 April 1789</li>
                <li><b>Father:</b> Ahmed III</li>
                <li><b>Wife:</b> Ayşe Sineperver Sultan and others</li>
                <li><b>Title:</b> Twenty-seventh Ottoman Sultan</li>
                <li><b>Reign:</b> 1774–1789</li>
                <li><b>Important Work:</b> Supported administrative and military reforms.</li>
            </ul>
            <p>
                Abdul Hamid I became Sultan after the Russo-Turkish
                War and the Treaty of Küçük Kaynarca in 1774.
                He worked to improve the army and administration
                while facing serious challenges from foreign powers.
            </p>
            <button><Link to="/sultan/abdul-hamid-i" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVLB_rSm1zUTvYeIf5bfRGRe_rOubF8n9kEBtF4R4cYQ&s=10" alt="Selim III"></img>
            <h2>Sultan Selim III</h2>
            <ul>
                <li><b>Full Name:</b> Selim III</li>
                <li><b>Birth Date:</b> 24 December 1761</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 28 July 1808</li>
                <li><b>Father:</b> Mustafa III</li>
                <li><b>Wife:</b> Nefizar Kadın and others</li>
                <li><b>Title:</b> Twenty-eighth Ottoman Sultan</li>
                <li><b>Reign:</b> 1789–1807</li>
                <li><b>Important Work:</b> Introduced the Nizam-i Cedid reforms.</li>
            </ul>
            <p>
                Selim III was known for his efforts to modernize the
                Ottoman Empire. He introduced the Nizam-i Cedid,
                or New Order, reforms to improve the military and
                government. Opposition to his reforms led to his removal.
            </p>
            <button><Link to="/sultan/selim-iii" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2oMDAtR8gxrSK9Sif00a874gnMZsDwIQospJKVqjdDg&s=10" alt="Mustafa IV"></img>
            <h2>Sultan Mustafa IV</h2>
            <ul>
                <li><b>Full Name:</b> Mustafa IV</li>
                <li><b>Birth Date:</b> 8 September 1779</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 17 November 1808</li>
                <li><b>Father:</b> Abdul Hamid I</li>
                <li><b>Wife:</b> Şevkinur Kadın</li>
                <li><b>Title:</b> Twenty-ninth Ottoman Sultan</li>
                <li><b>Reign:</b> 1807–1808</li>
                <li><b>Important Work:</b> Ruled during a period of political instability.</li>
            </ul>
            <p>
                Mustafa IV became Sultan after Selim III was removed
                from power. His short reign was marked by political
                conflict and opposition between reformers and
                traditional groups.
            </p>
            <button><Link to="/sultan/mustafa-iv" className="read-btn">Read History</Link></button>
        </div>

        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyTD4zQ6O1bAVYWu2OLD0WuI4V_izCSU1IsrMQG9ZBXg&s=10" alt="Mahmud II"></img>
            <h2>Sultan Mahmud II</h2>
            <ul>
                <li><b>Full Name:</b> Mahmud II</li>
                <li><b>Birth Date:</b> 20 July 1785</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 1 July 1839</li>
                <li><b>Father:</b> Abdul Hamid I</li>
                <li><b>Wife:</b> Bezmialem Sultan and others</li>
                <li><b>Title:</b> Thirtieth Ottoman Sultan</li>
                <li><b>Reign:</b> 1808–1839</li>
                <li><b>Important Work:</b> Abolished the Janissary Corps in 1826.</li>
            </ul>
            <p>
                Mahmud II introduced major reforms in the Ottoman
                Empire. He abolished the Janissary Corps in 1826
                and worked to modernize the army, education and
                government institutions.
            </p>
            <button><Link to="/sultan/mahmud-ii" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxoZO6ehv_8_9zzQp7oUx49QpmHHYobm3SrX_NdLsnAg&s=10" alt="Abdulmejid I"></img>
            <h2>Sultan Abdulmejid I</h2>
            <ul>
                <li><b>Full Name:</b> Abdulmejid I</li>
                <li><b>Birth Date:</b> 25 April 1823</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 25 June 1861</li>
                <li><b>Father:</b> Mahmud II</li>
                <li><b>Wife:</b> Şevkefza Sultan and others</li>
                <li><b>Title:</b> Thirty-first Ottoman Sultan</li>
                <li><b>Reign:</b> 1839–1861</li>
                <li><b>Important Work:</b> Started the Tanzimat reform period.</li>
            </ul>
            <p>
                Abdulmejid I ruled during an important period of
                modernization. The Tanzimat reforms began in 1839
                under his rule. These reforms aimed to improve
                administration, law, education and the rights of citizens.
            </p>
            <button><Link to="/sultan/abdulmejid-i" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC-6DJMblrJBDrhFFSpZZjjYTS90nXF0klQF8G8jxlnA&s=10" alt="Abdulaziz"></img>
            <h2>Sultan Abdulaziz</h2>
            <ul>
                <li><b>Full Name:</b> Abdulaziz</li>
                <li><b>Birth Date:</b> 8 February 1830</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 4 June 1876</li>
                <li><b>Father:</b> Mahmud II</li>
                <li><b>Wife:</b> Dürrünev Kadın and others</li>
                <li><b>Title:</b> Thirty-second Ottoman Sultan</li>
                <li><b>Reign:</b> 1861–1876</li>
                <li><b>Important Work:</b> Modernized parts of the navy and transport system.</li>
            </ul>
            <p>
                Abdulaziz worked to strengthen the Ottoman navy
                and modernize the empire's infrastructure. He
                became the first Ottoman Sultan to make official
                visits to European countries.
            </p>
            <button><Link to="/sultan/abdulaziz" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwlYWgvIY3dgVE81NPbHHrGvAxcqXT7G221EMuIXC6DQ&s=10" alt="Murad V"></img>
            <h2>Sultan Murad V</h2>
            <ul>
                <li><b>Full Name:</b> Murad V</li>
                <li><b>Birth Date:</b> 21 September 1840</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 29 August 1904</li>
                <li><b>Father:</b> Abdulmejid I</li>
                <li><b>Wife:</b> Several consorts</li>
                <li><b>Title:</b> Thirty-third Ottoman Sultan</li>
                <li><b>Reign:</b> May–August 1876</li>
                <li><b>Important Work:</b> Briefly ruled during a constitutional crisis.</li>
            </ul>
            <p>
                Murad V became Sultan in May 1876 but ruled for
                only about three months. Due to political and
                personal difficulties, he was removed from the
                throne and succeeded by his brother Abdul Hamid II.
            </p>
            <button><Link to="/sultan/murad-v" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwhdhC4-g4jKiYNVqv_0cdxJZ81vgR-dVtjaFJilwHXg&s=10" alt="Abdul Hamid II"></img>
            <h2>Sultan Abdul Hamid II</h2>
            <ul>
                <li><b>Full Name:</b> Abdul Hamid II</li>
                <li><b>Birth Date:</b> 21 September 1842</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 10 February 1918</li>
                <li><b>Father:</b> Abdulmejid I</li>
                <li><b>Wife:</b> Several consorts</li>
                <li><b>Title:</b> Thirty-fourth Ottoman Sultan</li>
                <li><b>Reign:</b> 1876–1909</li>
                <li><b>Important Work:</b> Developed the Hejaz Railway project.</li>
            </ul>
            <p>
                Abdul Hamid II ruled during a challenging period
                in Ottoman history. He supported the development
                of the Hejaz Railway, education and communication
                systems. He was removed from the throne in 1909.
            </p>
            <button><Link to="/sultan/abdul-hamid-ii" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfc-W8Vv34MfBA6e8fQ_lVQW3tMj1NdbyMJM2X6zYC1Q&s=10" alt="Mehmed V"></img>
            <h2>Sultan Mehmed V</h2>
            <ul>
                <li><b>Full Name:</b> Mehmed Reşad</li>
                <li><b>Birth Date:</b> 2 November 1844</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 3 July 1918</li>
                <li><b>Father:</b> Abdulmejid I</li>
                <li><b>Wife:</b> Kamures Kadın and others</li>
                <li><b>Title:</b> Thirty-fifth Ottoman Sultan</li>
                <li><b>Reign:</b> 1909–1918</li>
                <li><b>Important Work:</b> Ruled during World War I.</li>
            </ul>
            <p>
                Mehmed V became Sultan after Abdul Hamid II.
                His reign included the Balkan Wars and World War I.
                The Ottoman Empire entered World War I in 1914
                and faced major military and political challenges.
            </p>
            <button><Link to="/sultan/mehmed-v" className="read-btn">Read History</Link></button>
        </div>


        <div class="sultan-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxG9W73nsCRIJGpljbMDmbjBc1FXc4ItgJCDwFsncfxg&s=10" alt="Mehmed VI"></img>
            <h2>Sultan Mehmed VI</h2>
            <ul>
                <li><b>Full Name:</b> Mehmed Vahideddin</li>
                <li><b>Birth Date:</b> 14 January 1861</li>
                <li><b>Birth Place:</b> Constantinople</li>
                <li><b>Death Date:</b> 16 May 1926</li>
                <li><b>Father:</b> Abdulmejid I</li>
                <li><b>Wife:</b> Nazikeda Kadın and others</li>
                <li><b>Title:</b> Thirty-sixth and Last Ottoman Sultan</li>
                <li><b>Reign:</b> 1918–1922</li>
                <li><b>Important Work:</b> Last ruler of the Ottoman dynasty as Sultan.</li>
            </ul>
            <p>
                Mehmed VI was the last Ottoman Sultan. He ruled
                after World War I, during the occupation of
                Constantinople and the Turkish War of Independence.
                The Ottoman Sultanate was abolished in 1922,
                bringing the Ottoman Empire's rule to an end.
            </p>
            <button><Link to="/sultan/mehmed-vi" className="read-btn">Read History</Link></button>
            </div>
            </main>
                <footer>
        <p>© 2026 Ottoman History | All Rights Reserved</p>
        <p>Explore the Empire | Discover Its Legacy</p>
    </footer>
    </>
  );
}