# How to Add the 50 Sign Language Images to Your Android App

This guide shows you how to integrate the 50 ISL sign language image links into your Android app.

---

## Option 1: Load Images Directly from URLs (Easiest - Recommended)

### Step 1: Add Internet Permission

Open `AndroidManifest.xml` and add this line **before** the `<application>` tag:

```xml
<uses-permission android:name="android.permission.INTERNET" />
```

### Step 2: Add Glide Library (for loading images)

Open `app/build.gradle` (Module: app) and add this dependency:

```gradle
dependencies {
    implementation 'com.github.bumptech.glide:glide:4.16.0'
    annotationProcessor 'com.github.bumptech.glide:compiler:4.16.0'
}
```

### Step 3: Create the Data Model

Create a new Kotlin file `Sign.kt`:

```kotlin
data class Sign(
    val id: String,
    val name: String,
    val category: String,
    val imageUrl: String
)
```

### Step 4: Create the Data Source

Create a new Kotlin file `SignData.kt` with all 50 signs:

```kotlin
object SignData {
    val signs = listOf(
        Sign("ISL-0001", "Hello", "Greetings", "https://i.ytimg.com/vi/yBQA3coUjH0/hqdefault.jpg"),
        Sign("ISL-0002", "Thank You", "Greetings", "https://i.ytimg.com/vi/Yz4vZ5ALDfw/hqdefault.jpg"),
        Sign("ISL-0003", "Please", "Greetings", "https://i.ytimg.com/vi/ucFQ8RTTV4A/hqdefault.jpg"),
        Sign("ISL-0004", "Sorry", "Greetings", "https://i.ytimg.com/vi/TiPPYhh323E/hqdefault.jpg"),
        Sign("ISL-0005", "Yes", "Greetings", "https://i.ytimg.com/vi/LAT-u9Ww5ZU/hqdefault.jpg"),
        Sign("ISL-0006", "No", "Greetings", "https://i.ytimg.com/vi/rvjY9vlX_H4/hqdefault.jpg"),
        Sign("ISL-0007", "I", "Daily Needs", "https://i.ytimg.com/vi/0klM2u7dV9M/hqdefault.jpg"),
        Sign("ISL-0008", "You", "Daily Needs", "https://i.ytimg.com/vi/phRNBxqNuFQ/hqdefault.jpg"),
        Sign("ISL-0009", "We", "Daily Needs", "https://i.ytimg.com/vi/ajlN6H1IeNQ/hqdefault.jpg"),
        Sign("ISL-0010", "Water", "Daily Needs", "https://i.ytimg.com/vi/6tq9K5bCLNw/hqdefault.jpg"),
        Sign("ISL-0011", "Food", "Food", "https://i.ytimg.com/vi/okkkPNVcTfQ/hqdefault.jpg"),
        Sign("ISL-0012", "Hungry", "Daily Needs", "https://i.ytimg.com/vi/Hx_qIWAYD-g/hqdefault.jpg"),
        Sign("ISL-0013", "Thirsty", "Daily Needs", "https://i.ytimg.com/vi/wNm_sRMVOME/hqdefault.jpg"),
        Sign("ISL-0014", "Sleep", "Daily Needs", "https://i.ytimg.com/vi/nIBj-sIAi3s/hqdefault.jpg"),
        Sign("ISL-0015", "Help", "Emergency", "https://i.ytimg.com/vi/0iE1wBnQ7JY/hqdefault.jpg"),
        Sign("ISL-0016", "Emergency", "Emergency", "https://i.ytimg.com/vi/hnwJMWsU8tg/hqdefault.jpg"),
        Sign("ISL-0017", "Police", "Emergency", "https://i.ytimg.com/vi/NmPpZgrECW0/hqdefault.jpg"),
        Sign("ISL-0018", "Ambulance", "Emergency", "https://i.ytimg.com/vi/eSiRWk0b_og/hqdefault.jpg"),
        Sign("ISL-0019", "Fire", "Emergency", "https://i.ytimg.com/vi/Bw5ArWRzpAY/hqdefault.jpg"),
        Sign("ISL-0020", "Danger", "Emergency", "https://i.ytimg.com/vi/YFrtVUeFoe4/hqdefault.jpg"),
        Sign("ISL-0021", "Mother", "Family", "https://i.ytimg.com/vi/1sZ4BSOC8nc/hqdefault.jpg"),
        Sign("ISL-0022", "Father", "Family", "https://i.ytimg.com/vi/iFW5Yv8aqcw/hqdefault.jpg"),
        Sign("ISL-0023", "Brother", "Family", "https://i.ytimg.com/vi/zEhEGpPHGLE/hqdefault.jpg"),
        Sign("ISL-0024", "Sister", "Family", "https://i.ytimg.com/vi/YCnpEJTrtb4/hqdefault.jpg"),
        Sign("ISL-0025", "Friend", "Family", "https://i.ytimg.com/vi/T8g7H3Ie5YU/hqdefault.jpg"),
        Sign("ISL-0026", "Home", "Places", "https://i.ytimg.com/vi/CW7GMWIBuvg/hqdefault.jpg"),
        Sign("ISL-0027", "School", "Education", "https://i.ytimg.com/vi/OvDIlDiFmnU/hqdefault.jpg"),
        Sign("ISL-0028", "Teacher", "Education", "https://i.ytimg.com/vi/tcHUMXaIuw0/hqdefault.jpg"),
        Sign("ISL-0029", "Student", "Education", "https://i.ytimg.com/vi/Y66DFt19PyE/hqdefault.jpg"),
        Sign("ISL-0030", "Book", "Education", "https://i.ytimg.com/vi/iCZL3lk119A/hqdefault.jpg"),
        Sign("ISL-0031", "Doctor", "Health", "https://i.ytimg.com/vi/gh-j3RfTA4M/hqdefault.jpg"),
        Sign("ISL-0032", "Medicine", "Health", "https://i.ytimg.com/vi/YQ-O-pVHqcE/hqdefault.jpg"),
        Sign("ISL-0033", "Pain", "Health", "https://i.ytimg.com/vi/B71wV1k7n4M/hqdefault.jpg"),
        Sign("ISL-0034", "Walk", "Travel", "https://i.ytimg.com/vi/dnsRlHbxskg/hqdefault.jpg"),
        Sign("ISL-0035", "Stop", "Travel", "https://i.ytimg.com/vi/Vl5FZxkx3IQ/hqdefault.jpg"),
        Sign("ISL-0036", "Left", "Travel", "https://i.ytimg.com/vi/CpYIKn7qaIY/hqdefault.jpg"),
        Sign("ISL-0037", "Right", "Travel", "https://i.ytimg.com/vi/7P9YL1tEnVs/hqdefault.jpg"),
        Sign("ISL-0038", "Good", "Emotions", "https://i.ytimg.com/vi/Ef0Ur3KN16M/hqdefault.jpg"),
        Sign("ISL-0039", "Bad", "Emotions", "https://i.ytimg.com/vi/Wi0iDXiVO3Q/hqdefault.jpg"),
        Sign("ISL-0040", "Happy", "Emotions", "https://i.ytimg.com/vi/p9SdpeHMkZ0/hqdefault.jpg"),
        Sign("ISL-0041", "Sad", "Emotions", "https://i.ytimg.com/vi/-8lsoySXlPg/hqdefault.jpg"),
        Sign("ISL-0042", "Angry", "Emotions", "https://i.ytimg.com/vi/x5VIvDZhXNg/hqdefault.jpg"),
        Sign("ISL-0043", "Love", "Emotions", "https://i.ytimg.com/vi/BjsGSvt1mxA/hqdefault.jpg"),
        Sign("ISL-0044", "Afraid", "Emotions", "https://i.ytimg.com/vi/1wTikbR4vsE/hqdefault.jpg"),
        Sign("ISL-0045", "Tired", "Emotions", "https://i.ytimg.com/vi/r9DiSHym81k/hqdefault.jpg"),
        Sign("ISL-0046", "Eat", "Food", "https://i.ytimg.com/vi/t729MGitv94/hqdefault.jpg"),
        Sign("ISL-0047", "Number 1", "Numbers", "https://i.ytimg.com/vi/HWrzrrE8-lY/hqdefault.jpg"),
        Sign("ISL-0048", "Number 2", "Numbers", "https://i.ytimg.com/vi/rK412FrGOxY/hqdefault.jpg"),
        Sign("ISL-0049", "Number 3", "Numbers", "https://i.ytimg.com/vi/MPCAeXe2E0c/hqdefault.jpg"),
        Sign("ISL-0050", "Number 4", "Numbers", "https://i.ytimg.com/vi/Ht6fXw6roFc/hqdefault.jpg")
    )

    fun getByCategory(category: String): List<Sign> = signs.filter { it.category == category }
    fun getByName(name: String): Sign? = signs.find { it.name == name }
}
```

### Step 5: Display Images in a RecyclerView

Create `SignAdapter.kt`:

```kotlin
class SignAdapter(private val signs: List<Sign>) :
    RecyclerView.Adapter<SignAdapter.SignViewHolder>() {

    class SignViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val imageView: ImageView = itemView.findViewById(R.id.imageView)
        val nameText: TextView = itemView.findViewById(R.id.nameText)
        val categoryText: TextView = itemView.findViewById(R.id.categoryText)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): SignViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_sign, parent, false)
        return SignViewHolder(view)
    }

    override fun onBindViewHolder(holder: SignViewHolder, position: Int) {
        val sign = signs[position]
        holder.nameText.text = sign.name
        holder.categoryText.text = sign.category

        // Load image using Glide
        Glide.with(holder.itemView.context)
            .load(sign.imageUrl)
            .placeholder(R.drawable.placeholder)  // optional
            .error(R.drawable.error_image)        // optional
            .into(holder.imageView)
    }

    override fun getItemCount() = signs.size
}
```

### Step 6: Create Layout `item_sign.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:orientation="vertical"
    android:padding="8dp">

    <ImageView
        android:id="@+id/imageView"
        android:layout_width="match_parent"
        android:layout_height="200dp"
        android:scaleType="centerCrop"
        android:contentDescription="Sign language image" />

    <TextView
        android:id="@+id/nameText"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:textSize="18sp"
        android:textStyle="bold"
        android:layout_marginTop="4dp" />

    <TextView
        android:id="@+id/categoryText"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:textSize="14sp"
        android:textColor="#666666" />
</LinearLayout>
```

### Step 7: Set Up in MainActivity

```kotlin
class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val recyclerView = findViewById<RecyclerView>(R.id.recyclerView)
        recyclerView.layoutManager = LinearLayoutManager(this)
        recyclerView.adapter = SignAdapter(SignData.signs)
    }
}
```

---

## Option 2: Load Images in a Simple GridView (No RecyclerView)

### `activity_main.xml`:
```xml
<GridView
    android:id="@+id/gridView"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:numColumns="2"
    android:verticalSpacing="8dp"
    android:horizontalSpacing="8dp"
    android:padding="8dp" />
```

### `MainActivity.kt`:
```kotlin
class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val gridView = findViewById<GridView>(R.id.gridView)
        gridView.adapter = SignGridAdapter(this, SignData.signs)
    }
}
```

### `SignGridAdapter.kt`:
```kotlin
class SignGridAdapter(
    private val context: Context,
    private val signs: List<Sign>
) : BaseAdapter() {

    override fun getCount() = signs.size
    override fun getItem(position: Int) = signs[position]
    override fun getItemId(position: Int) = position.toLong()

    override fun getView(position: Int, convertView: View?, parent: ViewGroup?): View {
        val view = convertView ?: LayoutInflater.from(context)
            .inflate(R.layout.item_sign, parent, false)

        val sign = signs[position]
        val imageView = view.findViewById<ImageView>(R.id.imageView)
        val nameText = view.findViewById<TextView>(R.id.nameText)

        nameText.text = sign.name
        Glide.with(context)
            .load(sign.imageUrl)
            .into(imageView)

        return view
    }
}
```

---

## Option 3: Load from JSON File (If you want to use the JSON file)

1. Copy `isl-sign-images.json` into your app's `assets/` folder
2. Add Gson dependency:
```gradle
implementation 'com.google.code.gson:gson:2.10.1'
```

3. Load and parse:
```kotlin
class SignResponse {
    val signs: List<Sign> = emptyList()
}

fun loadSignsFromJson(context: Context): List<Sign> {
    val json = context.assets.open("isl-sign-images.json")
        .bufferedReader().use { it.readText() }
    val response = Gson().fromJson(json, SignResponse::class.java)
    return response.signs
}
```

---

## Important Notes

1. **Internet Required**: These images load from YouTube's CDN, so the app needs internet access
2. **Image Size**: Each image is 480x360 pixels (HQ thumbnail)
3. **Offline Support**: For offline use, download the images and store them in `res/drawable/` or use Glide's disk caching
4. **Video Links**: Each sign also has a corresponding YouTube video at `https://www.youtube.com/watch?v={videoId}` if you want to add video demonstrations

## Quick Test

To quickly test one image loads correctly, add this to any Activity:

```kotlin
val imageView = findViewById<ImageView>(R.id.imageView)
Glide.with(this)
    .load("https://i.ytimg.com/vi/yBQA3coUjH0/hqdefault.jpg")
    .into(imageView)