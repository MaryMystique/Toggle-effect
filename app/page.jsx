"use client"
import React, { useEffect, useState } from 'react'

const page = () => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
    };

    useEffect(() => {
      document.body.className = theme;  
    }, [theme]);
  
     const planData = [
    { day: "1", verse: "Isaiah 30:15-22", note: "Ask Jesus to help you get back on track." },
    { day: "2", verse: "Psalm 25:1-22", note: "Pray + journal about ways you can get back on track." },
    { day: "3", verse: "Proverbs 31:1-18", note: "Make a list of Bible verses to help you this month." },
    { day: "4", verse: "Romans 12:1–12", note: "Rely on Jesus to be your strength when you fail." },
    { day:  "5", verse: "1 John 1:1–10" ,note: "Make a playlist of songs to inspire you."  },
    { day:  "6", verse: "Luke 15:11–24", note: "Just be a daughter in the arms of her Father."  },
    { day: "7", verse: "Proverbs 4:1–13", note: "Spend time in God’s Word + prayer without your phone." },
    { day: "8", verse: "Proverbs 4:14–27", note: "When you fail, run to Jesus and start again."  },
    { day: "9", verse: "1 Peter 5:1–11", note: "Pray + journal some habits you’d like to change."},
    { day: "10", verse: "Hosea 14:1–9", note: "Be honest with God about your struggles."},
    { day: "11", verse: "Hebrews 12:1–13",note: "Look up Bible verses specific to your struggles."},
    { day: "12", verse: "Philippians 4:1–9", note: "Plan a Bible study date with friends."},
    { day: "13", verse: "John 14:15–27", note: "Reflect on your progress so far. Don’t give up!"  },
    { day: "14", verse: "Psalm 23:1–6", note: "Rest knowing that Jesus is all you need."  },
    { day: "15", verse: "Lamentations 3:1–33", note: "Lay any guilt or shame at the foot of the cross."  },
    { day: "16", verse: "Lamentations 3:34–66", note: "Ask Jesus to help you love Him + His Word more." },
    { day: "17", verse: "James 4:1–10", note: "Pray + journal about the woman you want to become."},
    { day: "18", verse: "Isaiah 55:1–13", note: "Watch Godly YouTubers or podcasters." },
    { day: "19", verse: "Hosea 6:1–11", note: "Spend time with Jesus in nature." },
    { day: "20", verse: "Psalm 51:1–19",  note: "Ask God to renew your heart + mind."  },
    { day: "21", verse: "John 15:1–17",  note: "Make a list of reasons why you love Jesus."  },
    { day: "22", verse: "Matthew 6:19–34", note: "Pray + reflect if there’s anything pulling you away from God."  },
    { day: "23", verse: "Hebrews 4:12–16", note: "Journal about your dreams + passions."  },
    { day: "24", verse: "1 Corinthians 10:1–13", note: "Pray for protection against spiritual warfare."},
    { day: "25", verse: "Psalm 63:1–11", note: "Be careful what you consume (social media, music, etc.)."},
    { day: "26", verse: "Luke 9:18–27", note: "Look up verses about God’s grace + forgiveness."  },
    { day: "27", verse: "Psalm 139:1–24", note: "Plan a Christian movie night with friends."  },
    { day: "28",  verse: "1 John 2:1–14", note: "Focus on serving Jesus + others today."  },
    { day: "29", verse: "1 John 2:15–29", note: "Go on a walk with Jesus + pray or listen to worship music."},
    { day: "30", verse: "Philippians 3:1–14", note: "Reflect + journal about what you learned this month."  },
  ];
  return (
    <main className='min-h-dvh p-5'>
      <div className='flex justify-end'>
         <button onClick={toggleTheme} className='bg-red-500 text-white text-xl rounded-full px-5 py-3'>Change theme</button>
      </div>
       <div className="homepage">
      <h1>September '25 Little Bible Plan</h1>
      <p><em>“Falling” back on track with Jesus</em></p>
      <div className="calendar">
        {planData.map((item) => (
          <div key={item.day} className="day-card">
            <h3>Day {item.day}</h3>
            <p><strong>{item.verse}</strong></p>
            <p>{item.note}</p>
          </div>
        ))}
      </div>
    </div>    
     </main>
  )
}
export default page
