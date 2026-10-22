var e=`#include <iostream>
using namespace std;

class Product {
  private:
    int product_id;
    int price;

  public:
    Product(int i, int j) {
        price = i;
        product_id = j;
    }

    operator int() const {
        return product_id;
    }
};

int main() {
    Product p(100, 42);
    int i = p;
    cout << i << endl;
    return 0;
}
`;export{e as default};