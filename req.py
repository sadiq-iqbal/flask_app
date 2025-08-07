from requests import get

response = get("http://127.0.0.1:5000/api/imgs/1")
content = response.content  # get the content of the response object
print(content)
# with open("image.jpg", "wb") as f:
#     f.write(content)
