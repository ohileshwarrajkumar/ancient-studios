-- Seed plans + draft projects (admin confirms release status). Book order is deliberate.
insert into public.subscription_plans(id,name,tier,price_paise,validity_days,calendar_months,calendar_years,benefits) values
 ('free','FREE MEMBER','Free',0,null,null,null,'["Free content","Trailers"]'),
 ('weekly','WEEKLY — BRONZE','Bronze',1900,7,null,null,'["Premium movies","Premium comics","Ad-free"]'),
 ('monthly','MONTHLY — SILVER','Silver',5900,null,1,null,'["Premium movies & comics","Exclusive challenges","Premium badge"]'),
 ('yearly','YEARLY — GOLD','Gold',49900,null,null,1,'["Everything in Silver","Bonus content","Early access"]'),
 ('lifetime','LIFETIME — DIAMOND','Diamond',149900,null,null,null,'["Lifetime premium","No expiry"]')
on conflict(id) do update set price_paise=excluded.price_paise,name=excluded.name;

insert into public.content(slug,title,type,universe,access,status,genre,language,description,creator) values
 ('the-buried-kingdom','KAALA RAJIYAM — Book 1: THE BURIED KINGDOM','comic','KAALA RAJIYAM','free','draft','Gangster / Crime / Mystery','Tamil / English','Rudhran first appears like a villain.','Ohileshwar Rajkumar'),
 ('rudhran-birth-of-a-king','RUDHRAN — THE BIRTH OF A KING (Book 2)','comic','KAALA RAJIYAM','premium','draft','Origin / Drama','Tamil / English','Why Rudhran became that way. 100 pages / 10 chapters.','Ohileshwar Rajkumar'),
 ('kaala-rajiyam-part-1','Kaala Rajiyam Part 1','movie','KAALA RAJIYAM','premium','draft','Gangster / Crime','Tamil','Draft — admin confirms release.','Ohileshwar Rajkumar'),
 ('kaala-rajiyam-part-2','Kaala Rajiyam Part 2','movie','KAALA RAJIYAM','premium','draft','Gangster / Crime','Tamil','Draft.','Ohileshwar Rajkumar'),
 ('kaala-rajiyam-part-3','Kaala Rajiyam Part 3','movie','KAALA RAJIYAM','premium','draft','Gangster / Crime','Tamil','Draft.','Ohileshwar Rajkumar'),
 ('agniyan-living-fire','AGNIYAN — THE LIVING FIRE','movie','SUPERHERO UNIVERSE','premium','in-development','Superhero','Tamil','In development.','Ohileshwar Rajkumar'),
 ('agniyan-project-zero','AGNIYAN — PROJECT ZERO','series','SUPERHERO UNIVERSE','premium','pre-production','Superhero / Sci-Fi','Tamil','Pre-production.','Ohileshwar Rajkumar'),
 ('prahari-first-watch','PRAHARI — THE FIRST WATCH','comic','SUPERHERO UNIVERSE','free','coming-soon','Superhero / Mythology','Tamil / English','Coming soon.','Ohileshwar Rajkumar')
on conflict(slug) do nothing;

insert into public.characters(slug,name,role,universe) values
 ('rudhran','Rudhran','The Buried King','KAALA RAJIYAM'),
 ('ravindran','Ravindran','Hero of The Buried Kingdom','KAALA RAJIYAM'),
 ('mayasuran','Mayasuran','The Mastermind','KAALA RAJIYAM'),
 ('nandhini','Nandhini','Heart of Rudhran''s past','KAALA RAJIYAM'),
 ('sivanathan','Sivanathan','Father of Rudhran','KAALA RAJIYAM'),
 ('sivagami','Sivagami','Mother of Rudhran','KAALA RAJIYAM'),
 ('thirumoorthy','Thirumoorthy','Keeper of secrets','KAALA RAJIYAM'),
 ('meenakshi','Meenakshi','Voice of the people','KAALA RAJIYAM'),
 ('muthuvel-pandian','Muthuvel Pandian','Power of the border','KAALA RAJIYAM'),
 ('devaraj','Devaraj','The final reveal','KAALA RAJIYAM')
on conflict(slug) do nothing;

insert into public.studio_settings(key,value) values
 ('studio','{"name":"ANCIENT STUDIOS","tagline":"Every Frame Creates an Emotion","founder":"Ohileshwar Rajkumar"}')
on conflict(key) do nothing;

-- Storage buckets: public posters/trailers; PRIVATE premium media (signed URLs only).
insert into storage.buckets(id,name,public) values
 ('public-media','public-media',true),('premium-media','premium-media',false)
on conflict(id) do nothing;
create policy public_media_read on storage.objects for select
  using(bucket_id='public-media');
create policy premium_media_member_read on storage.objects for select
  using(bucket_id='premium-media' and (public.has_active_membership() or public.is_admin()));
create policy admin_media_write on storage.objects for all
  using(public.is_admin()) with check(public.is_admin());
